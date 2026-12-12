import Form from 'next/form';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BookOpen, CalendarDays, Check, Clock, IdCard, Laptop, LibraryBig, Plug, Route, Search, Wifi } from '../action-icons.ts';
import DurationField from '../duration-field.tsx';
import AutoDistance from './auto-distance.tsx';
import CardDetails from './card-details.tsx';
import CardPhoto, { CardPhotoPlaceholder } from './card-photo.tsx';
import Pagination from './pagination.tsx';
import AdvancedFilters from './advanced-filters.tsx';
import EquipmentFilters from './equipment-filters.tsx';
import ResultLayout, { LayoutControls, LayoutField, LayoutLink } from './result-layout.tsx';
import RegionFilters from '../region-filters.tsx';
import directory from '../../public/datasets/library-directory.json';
import { libraryCatalog, type RegionalLibrary } from '../../lib/library-catalog.ts';
import { distanceKm, parseCoordinates } from '../../lib/distance.ts';
import { backupLibraries, checkedStudyArea, clock, documentLabels, entryDocumentRequirement, evaluate, facilities, kindLabels,
  regionalCards } from '../../lib/study.ts';
import type { Area, DocumentRequirement, Facility, Query } from '../../lib/study.ts';
import { pilotVisit } from '../../lib/taichung-visits.ts';
import { libraryPhotoIds } from '../../lib/mongodb.ts';
import { normalizeSearchText, requestedPage, searchRegion, searchTime } from '../../lib/search-query.ts';

type Params = Record<string, string | string[] | undefined>;
export const metadata: Metadata = { title: '查詢自修空間｜StudyGo' };
const facilityKeys = Object.keys(facilities) as Facility[];
const facilityIcons = { laptop: Laptop, wifi: Wifi, outlet: Plug };
const statuses = { yes: '符合條件', unknown: '待確認', no: '不符合' } as const;
const documentShortLabels = { none: '免特定證件', required: '需特定證件', unknown: '證件待確認' };
const pageSize = 15;
const taipeiDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', dateStyle: 'short' });
const districtOrder = new Intl.Collator('zh-Hant');

export default async function SearchPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const get = (key: string) => typeof params[key] === 'string' ? params[key] : undefined;
  const today = taipeiDate.format(new Date());
  const time = searchTime(today, get('date'), get('start'), get('duration'));
  const checkTime = get('availability') === '1';
  const requestedKind = get('kind');
  const kind = requestedKind && Object.hasOwn(kindLabels, requestedKind) ? requestedKind as Area['kind'] : '';
  const equipment = facilityKeys.filter((key) => get(key) === 'on');
  const requestedDocuments = get('documents');
  const documentFilter = requestedDocuments === 'required' || requestedDocuments === 'none' ? requestedDocuments : '';
  const keyword = (get('q') ?? '').trim().slice(0, 100);
  const original = get('original') ?? '';
  const position = parseCoordinates(get('position'));
  const page = requestedPage(get('page'));
  const searched = get('search') === '1';
  const query: Query = { date: time.date, start: time.startMinute, duration: time.duration, kind, required: equipment };

  const { libraries } = await libraryCatalog();
  const regions = new Map(Object.keys(directory.cityCounts).map((name) => [name, new Set<string>()]));
  for (const library of libraries) if (library.district) regions.get(library.city)!.add(library.district);
  const districtsByCity = Object.fromEntries([...regions].map(([name, districts]) =>
    [name, [...districts].sort(districtOrder.compare)]));
  const districtParam = get('district');
  const { city, district, invalidRegion } = searchRegion(districtsByCity, get('city') ?? (districtParam ? '臺中市' : ''), districtParam);
  const formKey = JSON.stringify(Object.entries(params).filter(([key]) => !['page', 'layout', 'sources', 'position'].includes(key)).sort());
  const selected = libraries.find((library) => library.id === original);
  const detailed = Boolean(checkTime || city || kind || documentFilter || time.changed || equipment.length || selected);
  const invalid = time.invalidTime || invalidRegion;
  const normalizedKeyword = normalizeSearchText(keyword);
  const candidates = invalid ? [] : libraries.filter((library) => (!city || library.city === city) && (!district || library.district === district) &&
    (!normalizedKeyword || normalizeSearchText(library.name + ' ' + library.address).includes(normalizedKeyword)));
  const evaluateLibrary = (library: RegionalLibrary) => {
    const matching = kind ? library.areas.filter((area) => area.kind === kind) : library.areas;
    const areas: (Area | undefined)[] = matching.length ? matching : [undefined];
    const distance = distanceKm(position, library.coordinates);
    return areas.map((area) => ({ library, distance, ...evaluate(library, area, query) }))
      .filter(({ documents }) => !documentFilter || documents === documentFilter);
  };
  const rank = { yes: 0, unknown: 1, no: 2 };
  type Result = ReturnType<typeof evaluateLibrary>[number];
  const compareDistance = (a: { distance?: number }, b: { distance?: number }) =>
    (a.distance ?? Number.MAX_VALUE) - (b.distance ?? Number.MAX_VALUE);
  const compareStatus = (a: Result, b: Result) => rank[a.status] - rank[b.status];
  const compareResults = (a: Result, b: Result) => compareStatus(a, b) || compareDistance(a, b);
  const evaluated = detailed ? candidates.flatMap(evaluateLibrary).sort(compareResults) : [];
  const sample = !detailed && !position && !searched && !keyword;
  const results = detailed ? evaluated : sample
    ? candidates.flatMap((library) => {
      const area = checkedStudyArea(library);
      return area ? [{ library, area }] : [];
    }).slice(0, 4)
    : candidates.map((library) => ({
      library,
      area: library.areas.find((area) => area.kind === 'study') ?? library.areas[0],
      distance: distanceKm(position, library.coordinates),
    })).sort(compareDistance);
  const totalPages = Math.max(1, Math.ceil(results.length / pageSize));
  const currentPage = Math.min(totalPages, page);
  const backupOrigin = position ?? selected?.coordinates;
  const backupCandidates = selected && !position && backupOrigin
    ? evaluated.filter(({ status }) => status === 'yes')
      .map((item) => ({ ...item, distance: distanceKm(backupOrigin, item.library.coordinates) })).sort(compareDistance)
    : evaluated;
  const backups = selected ? backupLibraries(backupCandidates, original) : [];
  const originalResult = !invalid && selected ? evaluateLibrary(selected).sort(compareStatus)[0] : undefined;
  const visibleResults = results.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const photoIds = [...new Set([...visibleResults, ...backups].map(({ library }) => library.id))];
  const photos = libraryPhotoIds(photoIds).catch(() => undefined);
  const resultsKey = JSON.stringify([formKey, currentPage, position]);
  const backupDistanceFrom = position ? '定位起點' : '原定館舍';

  function href(changes: Record<string, string>) {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (key === 'sources' || key === 'photos' || key === 'layout') continue;
      if (typeof value === 'string') next.set(key, value);
    }
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    return '/search' + (next.size ? '?' + next : '') + '#results';
  }

  return <main className="search-page">
      <section className="shell search-intro" aria-labelledby="search-page-title">
        <h1 id="search-page-title">查詢自修空間</h1>
      </section>
      <Form key={formKey} id="search" className="shell search" action="/search#results" aria-labelledby="search-page-title">
        <input type="hidden" name="search" value="1" />
        {position && <input type="hidden" name="position" value={get('position')} />}
        <LayoutField />
        {selected && <input type="hidden" name="original" value={selected.id} />}
        <div className="keyword-search">
          <input aria-label="館名或地址" type="search" name="q" maxLength={100} defaultValue={keyword} placeholder="搜尋館名或地址" />
          <button type="submit" aria-label="搜尋" title="搜尋"><Search size={19} aria-hidden="true" /></button>
        </div>
        <div className="search-options">
          <EquipmentFilters>
            {facilityKeys.map((key) => {
              const Icon = facilityIcons[key];
              return <label key={key}>
                <span className="check-control"><input type="checkbox" name={key} defaultChecked={equipment.includes(key)} />
                  <Check size={13} aria-hidden="true" /></span>
                <span className="filter-label"><Icon size={16} />{facilities[key]}</span></label>;
            })}
          </EquipmentFilters>
          {!invalid && <LayoutControls />}
        </div>
        <AdvancedFilters checkTime={checkTime}>
          <RegionFilters initialCity={city} initialDistrict={district} districtsByCity={districtsByCity} />
          <label><span className="filter-label"><CalendarDays size={16} />日期</span><input type="date" name="date" defaultValue={time.formDate} required /></label>
          <label><span className="filter-label"><Clock size={16} />開始時間</span><input type="time" name="start" defaultValue={time.formStart} required /></label>
          <DurationField minutes={time.formDuration} />
          <label><span className="filter-label"><LibraryBig size={16} />空間類型</span><select name="kind" defaultValue={kind}><option value="">所有空間</option>
            {Object.entries(kindLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label><span className="filter-label"><IdCard size={16} />入場證件</span>
            <select name="documents" defaultValue={documentFilter}>
              <option value="">不限</option>
              <option value="none">{documentLabels.none}</option>
              <option value="required">{documentLabels.required}</option>
            </select>
          </label>
        </AdvancedFilters>
      </Form>
      <ResultLayout>
        <AutoDistance />
        <div key={resultsKey} className="result-set">
          {time.invalidTime && <p className="notice" role="alert">日期或時段無效。請在進階篩選確認日期與分鐘數後重新查詢，使用時段須在同一天內。</p>}
          {invalidRegion && <p className="notice" role="alert">縣市或行政區不相符。請在進階篩選重新選擇地區。</p>}
          {!invalid && <>
            {detailed && <p className="distance-note">查詢時段 {time.date} · {clock(query.start)}–{clock(query.start + query.duration)}</p>}
            {sample && <div className="result-tools">
              <LayoutLink className="outline-link" href={href({ search: '1' })}>查看全部館舍</LayoutLink>
            </div>}
            {selected && <div className="notice"><strong>原定館舍：{selected.name}</strong> · {originalResult
              ? statuses[originalResult.status] : '沒有符合所選證件條件的空間'}
              {originalResult?.area && ' · ' + originalResult.area.name}
              {originalResult?.reasons.length ? <> · {originalResult.reasons.join('、')}
                {originalResult.closure && <> · <a href={originalResult.closure.url}>休館公告</a></>}</> : null}
              {' '}<LayoutLink href={href({ original: '', page: '' })}>清除原定館舍</LayoutLink></div>}
            {selected && <section className="backups" aria-label="備案比較">
              <h3>備案比較</h3>
              {backupOrigin && <p className="distance-note">以{backupDistanceFrom}為起點，依直線距離排序</p>}
              {backups.length ? <div className="cards">{backups.map((item) =>
                <LibraryCard key={item.library.id} {...item} photos={photos} distanceFrom={backupDistanceFrom} />)}</div> :
                <p>目前條件下沒有已確認符合的備案。{' '}
                  {city || keyword ? <LayoutLink href={href({ city: '', district: '', q: '', page: '' })}>擴大到全臺灣</LayoutLink> : '可調整條件再查詢。'}
                </p>}
            </section>}
            {!results.length && <p className="notice">沒有符合此篩選的結果。</p>}
            <div className="cards">{visibleResults.map((item) =>
              <LibraryCard key={item.library.id + (item.area?.name ?? '')} {...item}
                photos={photos}
                originalLink={item.library.id === original ? undefined : href({ original: item.library.id, q: '', page: '' })} />)}</div>
            {totalPages > 1 && <Pagination page={currentPage} total={totalPages}
              previous={currentPage > 1 ? href({ page: String(currentPage - 1) }) : undefined}
              next={currentPage < totalPages ? href({ page: String(currentPage + 1) }) : undefined} />}
          </>}
        </div>
      </ResultLayout>
    </main>;
}

type CardPhotos = Promise<Set<string> | undefined>;

async function LibraryPhoto({ library, photos }: { library: RegionalLibrary; photos: CardPhotos }) {
  const ids = await photos;
  return ids?.has(library.id)
    ? <CardPhoto id={library.id} name={library.name} />
    : <CardPhotoPlaceholder state={ids ? 'missing' : 'failed'} />;
}

function LibraryCard({ library, area, documents = entryDocumentRequirement(area), status, reasons, closure, openUntil, distance,
  distanceFrom = '定位起點', originalLink, photos }: {
  library: RegionalLibrary;
  area?: Area;
  documents?: DocumentRequirement;
  status?: keyof typeof statuses;
  reasons?: readonly string[];
  closure?: { reason: string; url: string };
  openUntil?: number;
  distance?: number;
  distanceFrom?: string;
  originalLink?: string;
  photos: CardPhotos;
}) {
  const visit = area && pilotVisit(library.id, area);
  const region = library.city + (library.district ? ' · ' + library.district : '');
  const space = area?.name ?? (library.studyRoom === false ? '無獨立自修室' : '閱覽空間待確認');
  const seats = area?.seats ? ' · ' + area.seats + ' 席' : '';
  const address = library.address || region + ' · 地址待確認';
  const destination = library.coordinates ?? library.address;
  const reason = reasons?.[0];
  const entry = area?.entryNote ?? (area?.access === 'walk-in' ? '現場入座' : area?.access === 'card'
    ? '需持' + (area.regionalCard ? regionalCards[area.regionalCard] : '國資圖或臺中市圖個人借閱證') + '，須預約或現場登記'
    : area?.access === 'restricted' ? '限指定身分' : area?.access === 'conditional' ? '須符合校外訪客資格' : '入場方式待確認');
  const documentChip = <span className="card-fact-chip" data-icon-trigger>
    <IdCard size={16} aria-hidden="true" />{documentShortLabels[documents]}
  </span>;
  const photo = <Suspense fallback={<CardPhotoPlaceholder state="loading" />}>
    <LibraryPhoto library={library} photos={photos} />
  </Suspense>;
  return <article className="card">
    {photo}
    <div className="card-content">
      <header className="card-heading">
        {status && <span className={'badge ' + status}>{statuses[status]}</span>}
        <h3>{library.name}</h3>
        {distance !== undefined && <p className="card-distance"><Route size={15} aria-hidden="true" />距{distanceFrom}約 {
          distance < 1 ? Math.round(distance * 1000) + ' 公尺' : distance.toFixed(1) + ' 公里'}</p>}
        <p className="address">{address}</p>
      </header>
      <div className="card-summary">
        <p className="card-space"><BookOpen size={16} aria-hidden="true" /><span>{space}{seats}</span></p>
        <ul className="card-quick-facts" role="list" aria-label="空間使用資訊">
          <li>{documentChip}</li>
          {openUntil !== undefined && <li className="card-fact-chip"><Clock size={15} aria-hidden="true" />可用至 {clock(openUntil)}</li>}
          {facilityKeys.filter((key) => area?.equipment[key] === true).map((key) => {
            const Icon = facilityIcons[key];
            return <li key={key} className="card-fact-chip"><Icon size={15} aria-hidden="true" />{key === 'laptop' ? '可用筆電' : facilities[key]}</li>;
          })}
        </ul>
        {reason && <p className="card-reason">{reason === closure?.reason ? <a href={closure.url}>{reason}</a> : reason}</p>}
      </div>
      <CardDetails name={library.name} address={address} destination={destination} space={space + seats}
        entry={entry} documentChip={documentChip} photo={photo} status={status && statuses[status]}
        openUntil={openUntil} reasons={reasons} closure={closure && { reason: closure.reason, url: closure.url }}
        originalLink={originalLink} visit={visit && { location: visit.location, entry: visit.entry, power: visit.power }}
        library={{ phone: library.phone, fax: library.fax, website: library.website, facilities: library.facilities,
          schedule: area?.slots?.length ? undefined : library.schedule, openingHours: library.openingHours,
          accessNote: library.accessNote, reviewNote: library.reviewNote }}
        area={area && { reservation: area.reservation, slots: area.slots, slotPeriod: area.slotPeriod,
          unconfirmedWeekdays: area.unconfirmedWeekdays, equipment: area.equipment }} />
    </div>
  </article>;
}
