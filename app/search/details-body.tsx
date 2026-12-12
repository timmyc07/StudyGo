import type { ReactNode } from 'react';
import { ArrowUpDown, Baby, BookOpen, CalendarDays, Clock, Fax, Laptop, LibraryBig, List,
  MapPin, Phone, Plug, Route, Wifi } from '../action-icons.ts';
import { clock, facilities, slotHours, weekdays, type Area, type Facility, type Library, type Slot } from '../../lib/study.ts';
import { directionsUrl } from '../../lib/distance.ts';
import { LayoutLink } from './result-layout.tsx';

export type Details = {
  name: string;
  library: Pick<Library, 'phone' | 'fax' | 'schedule' | 'openingHours' | 'facilities' | 'accessNote' | 'reviewNote' | 'website'>;
  area?: Pick<Area, 'reservation' | 'slots' | 'slotPeriod' | 'unconfirmedWeekdays' | 'equipment'>;
  address: string;
  destination: Parameters<typeof directionsUrl>[0];
  space: string;
  entry: string;
  documentChip: ReactNode;
  photo: ReactNode;
  visit?: { location: string; entry: string; power: string };
  status?: string;
  openUntil?: number;
  reasons?: readonly string[];
  closure?: { reason: string; url: string };
  originalLink?: string;
};

const facilityKeys = Object.keys(facilities) as Facility[];
const facilityIcons = { laptop: Laptop, wifi: Wifi, outlet: Plug };
const facilityGroups = [
  { Icon: BookOpen, match: /自[修習]|討論|研討|閱[讀覽]|書報|期刊/u },
  { Icon: Wifi, match: /上網|wi[\s-]?fi|網路|筆電|電腦|檢索|多媒體|插座|充電|視聽/iu },
  { Icon: LibraryBig, match: /借書|還書|借還|借閱|預約取書|取書機/u },
  { Icon: Baby, match: /親子|哺|集乳|嬰幼兒|尿布|兒童室/u },
  { Icon: ArrowUpDown, match: /電梯|升降|無障礙|坡道|停車|[iu]bike|自行車/iu },
];

function HoursList({ slots }: { slots: Slot[] }) {
  return <ul className="hours-list" role="list">{slots.map((slot) =>
    <li key={slot.day + ':' + slot.start}><span>週{weekdays[slot.day]}</span> <strong>{slotHours(slot)}</strong></li>)}</ul>;
}

function AnnouncedHours({ hours }: { hours: string }) {
  // Only separate ranges that share one explicit weekday label.
  const schedule = /^(週[^0-9。；：\n]+?)\s+(\d{1,2}:\d{2}[–—-]\d{1,2}:\d{2}(?:、\s*\d{1,2}:\d{2}[–—-]\d{1,2}:\d{2})*)(?:。([\s\S]*))?$/u.exec(hours.trim());
  if (!schedule) return hours;
  const [, days, ranges, note] = schedule;
  return <>
    <span>{days}</span>
    <ul className="hours-list" role="list">{ranges.split('、').map((range, index) =>
      <li key={index}><strong>{range.trim()}</strong></li>)}</ul>
    {note?.trim()}
  </>;
}

function LibraryFacilities({ items }: { items: string[] }) {
  const groups = Map.groupBy(items, name => facilityGroups.find(({ match }) => match.test(name))?.Icon ?? List);
  return <ul className="library-facilities" role="list" aria-label="館舍設備">{Array.from(groups, ([Icon, names]) =>
    names.map((name, index) => <li key={index} data-icon-trigger>
      <Icon className="action-icon" size={17} aria-hidden="true" />{name}
    </li>))}</ul>;
}

export default function DetailsBody({ name, library, area, address, destination, space, entry, documentChip, photo,
  visit, status, openUntil, reasons, closure, originalLink }: Details) {
  return <>
    <div className="library-intro">
      {photo}
      <div className="library-overview">
        <p className="address"><MapPin className="action-icon" size={17} aria-hidden="true" />{address}</p>
        <div className="library-space">
          <p className="area"><BookOpen className="action-icon" size={17} aria-hidden="true" /><span>{space} · {entry}</span></p>
          {documentChip}
        </div>
        <div className="card-actions">
          {destination && <a className="map-link" href={directionsUrl(destination)} aria-label={'地圖導航 ' + name + '（Google 地圖）'}>
            <MapPin className="action-icon" size={17} aria-hidden="true" />地圖導航</a>}
          {!closure && area?.reservation && <a href={area.reservation}><CalendarDays className="action-icon" size={17} aria-hidden="true" />前往館方預約</a>}
          {library.phone && <a href={'tel:' + library.phone} aria-label={'撥打館舍電話 ' + library.phone}>
            <Phone className="action-icon" size={17} aria-hidden="true" />{library.phone}</a>}
          {library.fax && <span className="card-fax" data-icon-trigger><Fax className="action-icon" size={16} aria-hidden="true" />傳真 {library.fax}</span>}
        </div>
      </div>
    </div>
    {(status || openUntil !== undefined) && <dl className="card-facts">
      {status && <div><dt>時段</dt><dd>{status}</dd></div>}
      {openUntil !== undefined && <div><dt>可用至</dt><dd className="open-until">{clock(openUntil)}</dd></div>}
    </dl>}
    {reasons?.length ? <ul className="reasons">{reasons.map((reason) => <li key={reason}>
      {reason === closure?.reason ? <a href={closure.url}>{reason}</a> : reason}</li>)}</ul> : null}
    {visit && <section className="library-section">
      <h3>到館資訊</h3>
      <dl className="visit-details">
        <div><dt>樓層</dt><dd>{visit.location}</dd></div>
        <div><dt>入座</dt><dd>{visit.entry}</dd></div>
        <div><dt>充電</dt><dd>{visit.power}</dd></div>
      </dl>
    </section>}
    <div className="library-visit">
      <section className="library-section library-hours">
        <h3><Clock className="action-icon" size={18} aria-hidden="true" />每週開放</h3>
        {area?.slots?.length ? <HoursList slots={area.slots} /> : <p>空間時段待確認</p>}
        {area?.slotPeriod && <p>適用期間 {area.slotPeriod.from} 至 {area.slotPeriod.until}</p>}
        {area?.unconfirmedWeekdays?.map((day) => <p key={day}>週{weekdays[day]}的空間時段待確認</p>)}
        {!area?.slots?.length && library.schedule?.length ? <>
          <h4>館舍開放時間</h4><HoursList slots={library.schedule} />
        </> : null}
        {library.openingHours && <>
          <h4>館方公告的開放時間</h4><div className="opening-hours"><AnnouncedHours hours={library.openingHours} /></div>
        </>}
      </section>
      <section className="library-section library-equipment">
        <h3><Plug className="action-icon" size={18} aria-hidden="true" />設備</h3>
        <dl className="library-equipment-status">{facilityKeys.map((key) => {
          const Icon = facilityIcons[key];
          const available = area?.equipment[key];
          return <div key={key} data-icon-trigger>
            <dt><Icon className="action-icon" size={16} aria-hidden="true" />{facilities[key]}</dt>
            <dd>{available === true ? '有' : available === false ? '未提供' : '待確認'}</dd>
          </div>;
        })}</dl>
      </section>
    </div>
    {library.facilities?.length ? <details className="facility-disclosure">
      <summary>館內設施（{library.facilities.length}）</summary>
      <LibraryFacilities items={library.facilities} />
    </details> : null}
    {(library.accessNote || library.reviewNote) && <details className="library-note">
      <summary>{library.accessNote ? '館方補充' : '規則核對'}</summary>
      {library.accessNote && <p>{library.accessNote}</p>}
      {library.reviewNote && <p>{library.reviewNote}</p>}
    </details>}
    <footer className="library-footer">
      <div className="source-links">
        {library.website && <a href={library.website}>館方網站 ↗</a>}
        <a href="/?sources=1#source-index">查看逐館來源索引</a>
      </div>
      {originalLink && <LayoutLink className="backup-link" href={originalLink}><Route className="action-icon" size={17} aria-hidden="true" />以此館為原定地點找備案</LayoutLink>}
    </footer>
  </>;
}
