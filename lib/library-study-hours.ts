import { minutes, type Slot } from './study.ts';

type WeeklyRange = [days: string, start: string, end: string];
type StudyHours = { name: string; ranges: WeeklyRange[]; url?: string };

export const lukangReadingRules = 'https://www.lukang.gov.tw/df_ufiles/063/鹿港鎮立圖書館閱覽規定(補中華民國).pdf';
const newTaipeiEvening: WeeklyRange[] = [['23456', '08:30', '21:00'], ['01', '08:30', '17:00']];
const newTaipeiHoursUrl = 'https://www.library.ntpc.gov.tw/singlehtml/be937c4bcb74427ca3d3c8fd5b4704b9';
const standardTaoyuan: WeeklyRange[] = [['23456', '08:30', '21:00'], ['01', '08:30', '17:00']];
const shortTaoyuan: WeeklyRange[] = [['0123456', '08:30', '17:00']];
const hsinchuRules = 'https://library.hccg.gov.tw/chhcml/app/data/view?id=18&module=userTerm&serno=b39fff74-7075-46ee-85c5-dee460b6f208';
const hsinchuLate: WeeklyRange[] = [['2345', '09:00', '21:00'], ['06', '09:00', '17:00']];

// 館舍詳情明列的專室時段。各範圍以 0 至 6 代表週日至週六。
const studyHours: Record<string, StudyHours | undefined> = {
  'plis-cb68ee849f5f2568cdd2': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-6f98b89ad15a79a64dc6': { name: '2 樓自修區', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-aa077d31f651076b59ef': { name: '5 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-2f3bedb51e2b23a23a59': { name: '自修區', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-328bb20a01970d84f947': { name: '7 樓個人 K 書座位', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-b5812bfda43fbd06e2a4': { name: '6 樓閱覽室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-ec1367a16695c5bd68b2': { name: '6 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-c770870780f2e3994cd2': { name: '8 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-4d33d19b31ac419fb05c': { name: '8 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-150e321d181fa2d97261': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-fc879c8531bf43aae2ef': { name: '5 樓自修區', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-6178fec7a54e55fdd3ff': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-2b5fb60dcc3812c8a2a4': { name: '6 樓多功能教室（自修室）', ranges: newTaipeiEvening,
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000101' },
  'plis-8c917529e3822d3a0ece': { name: '4 樓多功能教室（自修室）', ranges: newTaipeiEvening,
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000102' },
  'plis-57ce48850b70b219cfa1': { name: '2 樓多功能教室（自習）', ranges: [['0123456', '08:30', '17:00']],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000072' },
  'plis-49c73b57188489998e49': { name: '4 樓開放式景觀閱讀區', ranges: newTaipeiEvening,
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000068' },
  'plis-e1f47e046250c8795b4f': { name: '5 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-11aa3de99bcc8b6d545d': { name: '4 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-5ca7b8662f3ee724afdb': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-9de55bfc56b18ae1f99a': { name: '5 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-fbb1ce331b5c4abb48de': { name: '1 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-5700fc946f2296c185af': { name: '3 樓閱覽與自修區', ranges: [['0123456', '08:30', '17:00']], url: newTaipeiHoursUrl },
  'plis-058be989d22b992c5b8a': { name: '1 樓自修室', ranges: [['23456', '08:30', '19:00'], ['01', '08:30', '17:00']], url: newTaipeiHoursUrl },
  'plis-c488aeda8f5a5cec86b1': { name: '3 樓自修區', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-2f2978ce3cdb2b79f6ef': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-aadc3dc00e5a64262aae': { name: '1 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-28504a6154ab9f4b992f': { name: '2 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-e752f17584f7d20990de': { name: '2 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-5e3e0d107165abbc64e5': { name: '4 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-b80a3d048342d8ee000b': { name: '2 樓自修區', ranges: newTaipeiEvening, url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=733f9cf3e7014b5d8539266c0a4841b3' },
  'plis-c919871190687b80121b': { name: '5 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-5946ac04ea837232b6f2': { name: '4 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-2d54a2fbad4e1969f16d': { name: '2 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-a40a9a0b96d74b54147e': {
    name: '4 樓自修室', ranges: [['23456', '08:30', '18:00'], ['01', '08:30', '17:00']], url: newTaipeiHoursUrl,
  },
  'plis-45e2769173fd5cf565ff': { name: '5 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-eaf4c3b42e1346a4f7e0': {
    name: '地下 1 樓自修室', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=7093ce7b5a42406aaabf30ee52f60cd4',
  },
  'plis-bb7748d0af74c7cc9180': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-fbaad21dca36d8e7e69b': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-2a4837295385011e4ddd': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-e560724330a3485ec121': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-039d55a9f83160fc0e08': { name: '4 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-dce1cb93599d11a23eb5': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-b5da9bcc084818ab9965': { name: '2 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-524fbb8d8cdb1804a640': {
    name: '地下 1 樓自修室', ranges: [['023456', '08:00', '17:00']],
    url: 'https://w3fs.tainan.gov.tw/Download.ashx?n=TElOSzIucGRm&u=LzAwMS9VcGxvYWQvNTUvcmVsZmlsZS8xMDk4Ny80MjI3NTAwLzM5ZmE4MGU0LTExOGEtNGM1Yi04MDFiLTVmNDhiZDZiODcxNS5wZGY%3D',
  },
  'plis-e236f05575016f72b791': { name: '3 樓自修區', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-f6701d622c9bbfa1dd39': {
    name: '2 樓自修區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=7640156b5cc64f61be0839afb3c97cd0',
  },
  'plis-e2ead3dfd0dc3c336fa2': {
    name: '2 樓自修室', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=f6228a8566af4f7ab5c5276941dd6265',
  },
  'plis-c91fb11bd56bbbfda65a': { name: '2 樓自修區', ranges: newTaipeiEvening },
  'plis-12e793940725863678f5': { name: '3 樓自修區', ranges: newTaipeiEvening },
  'plis-49a9a08d63a7140714e4': { name: '3 樓自修區', ranges: newTaipeiEvening },
  'plis-48e5de0282ee6831ad5e': {
    name: '臨時館自修室', ranges: [['23456', '08:00', '17:30']],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=5FCD37374716CF00',
  },
  'plis-0994bc506ae1e6185a9b': {
    name: '自修室', ranges: [['23456', '08:00', '12:00'], ['23456', '12:30', '16:30']],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=D4937C27ED53D906',
  },
  'plis-f115f1f71be7cccd30e1': {
    name: '2 樓自修閱讀區', ranges: [],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=EBBCF8C0C79D379A',
  },
  'plis-fae0d6704655a10d32b6': {
    name: '地下室自修室', ranges: [['2345', '08:00', '21:00'], ['06', '08:00', '17:00']],
    url: 'https://ws.yunlin.gov.tw/Download.ashx?n=MTA55bm05bqm5paX5Y2X6Y6u5YWs5omA56ys5LqM5qyh5bel5L2c5aCx5ZGKLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNTA0L3JlbGZpbGUvMTQzNTAvNDI2MjMzLzgwM2UxMTczLWM2ZWEtNDUzNy04N2MyLWJmNGY5M2I4NzkxMy5wZGY%3D#page=33',
  },
  'plis-8169499cbbba67f6a2a9': {
    name: '1 樓自修區', ranges: [],
    url: 'https://lib.ylccb.gov.tw/wSite/sp?ctNode=6218&mp=1&orgId=005&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-eb3e95a67263e5cbf917': {
    name: '2 樓自修室', ranges: [], url: 'https://bjgov.yunlin.gov.tw/cp.aspx?n=6174',
  },
  'plis-e9b3e2917254313b6d65': {
    name: '3 樓自習區', ranges: [],
    url: 'https://lib.ylccb.gov.tw/wSite/sp?ctNode=6218&mp=1&orgId=016&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-bdad3aa0558bd2be752e': {
    name: '2 樓自修區', ranges: [],
    url: 'https://lib.ylccb.gov.tw/wSite/sp?ctNode=6218&mp=1&orgId=011&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-ebb42497618c005f1223': {
    name: '4 樓自修室', ranges: [['23456', '08:30', '21:00'], ['01', '08:30', '17:00']],
    url: 'https://newtaipei.travel/zh-tw/attractions/detail/400300',
  },
  'plis-b00be5c51c040d2df953': {
    name: 'B 棟 2 樓自習室', ranges: [['023456', '08:00', '21:00']],
    url: 'https://www.dadun.culture.taichung.gov.tw/TCDCCFrontend/SpaceGuide/DadunCenterGuide',
  },
  'plis-3832d23bbe5146a74169': {
    name: '地下 1 樓自修閱覽室', ranges: [['23456', '08:00', '21:00'], ['01', '08:00', '17:00']],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000194',
  },
  'plis-ae310f74e5c07b98a13a': {
    name: '4 樓讀者自修室', ranges: [['23456', '09:00', '21:00'], ['0', '09:00', '17:00']],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000195',
  },
  'plis-8dca4ce01e0cbd22d089': {
    name: '3 樓閱覽自修區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=bf4bb431f2664f10bae45978b4832954',
  },
  'plis-8eaae46ec5451900d003': {
    name: '2 樓閱覽暨自修區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=69aa68e76c614169aeea5f032dcf5c62',
  },
  'plis-f4c982bf00e091bcc667': { name: '2 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-5f86e9631601d52f3f76': { name: '2 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-7f3cdf1da9a944e5be08': { name: '3 樓自修室', ranges: newTaipeiEvening, url: newTaipeiHoursUrl },
  'plis-b3c324c71459423ffadb': { name: '2 樓自修室', ranges: [['03456', '08:30', '17:00']], url: newTaipeiHoursUrl },
  'plis-4d0d0cfbe3a9cd856174': { name: '3 樓自修室', ranges: [['03456', '08:30', '17:00']], url: newTaipeiHoursUrl },
  'plis-8716facbfc53c13918c1': {
    name: '4 樓閱覽暨自修區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=1760f0ecd830481aae90dc6cbde7a4c4',
  },
  'plis-6d00200944a62fe5325d': {
    name: '3 樓閱覽暨自修區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=c9baa76a62c14087b16cd8f8a1e7bba4',
  },
  'plis-bd1ae9a8fe9b769cd7e7': {
    name: '2 樓自修閱覽室', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=a0aa6231771f4746b8523c02ee652977',
  },
  'plis-8616f8eb019058a7080c': {
    name: '2 樓自修閱覽區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=7ce26c583dfd45f896e4f02548c888f5',
  },
  'plis-6ce77ef085504435e7e7': {
    name: '藝文自修區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=1c60b08acab0482dafdef8a34ae50281',
  },
  'plis-116d6ca137065aaf1b89': {
    name: '3 樓自修室', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=a889c808b3c0413a88347eeabbecffca',
  },
  'plis-5b5fc3a61599de8068a6': {
    name: '3 樓自修區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=1096d82768304ebf8d5a14a403a535e0',
  },
  'plis-bf49fdd42ce29f518f45': {
    name: '1 樓自修室（兼供講座、活動使用）', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=5567ce3bc59f4f25bc585e805c4fdcfb',
  },
  'plis-6795e066a4aada80de3b': {
    name: '3 樓自修閱覽區', ranges: [['0123456', '08:30', '17:00']],
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=98439f27b16c43298a0f0c1a55373dde',
  },
  'plis-980d010f6445faec01ae': {
    name: '3 樓讀者自修區', ranges: [['0123456', '08:30', '17:00']],
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=2cbb91b2f45849a0948f082ecd02d71a',
  },
  'plis-85f7a6ce9e0a4091966e': {
    name: '3 樓自修區', ranges: [['23456', '08:30', '19:00'], ['01', '08:30', '17:00']],
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=6f4d0b6a06ea4e1dab0224428eaf4052',
  },
  'plis-461c4b474bd0eb749aaa': {
    name: '6 樓自修室', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=c8f73b16416c4bf5a00d18b2791b134b',
  },
  'plis-52b31760b5c01701738f': {
    name: '3 樓自修區', ranges: newTaipeiEvening,
    url: 'https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=87666d0966844572bc4bf24c9f706ed4',
  },
  'plis-1dee29e3f2257c15c1cd': {
    name: '2 樓自修區', ranges: [['23456', '09:00', '21:00'], ['01', '09:00', '17:00']],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000558',
  },
  'plis-5587a95889a363b4a4d6': {
    name: '4 樓自修室', ranges: [],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000245',
  },
  'plis-01c9a1adc4574a281c5b': {
    name: '2 樓自修室', ranges: [],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000443',
  },
  'plis-ac3add9fd375b8182dcc': {
    name: '2 樓自修室', ranges: [],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000458',
  },
  'plis-a84767f448c8fd5408a7': {
    name: '3 樓自習及閱報區', ranges: [['2345', '08:30', '12:00'], ['2345', '13:30', '21:00'], ['6', '08:30', '21:00']],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000285',
  },
  'plis-271e4d234a01bec2a0b0': {
    name: '2 樓自修閱覽區', ranges: [],
    url: 'https://www.cycab.gov.tw/wSite/sp?idPath=5217_5222_5236&mp=1&orgId=004&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-6937f16a63ea043f0527': {
    name: '3 樓自修教室', ranges: [],
    url: 'https://hcplibrary.hchcc.gov.tw/wSite/sp?idPath=4292_4295&mp=1&orgId=005&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-f0fd06a0e196d2f09357': {
    name: '1 樓自修室', ranges: [['0123456', '09:00', '21:00']],
    url: 'https://lib.bocach.gov.tw/cp.aspx?n=1212',
  },
  'plis-949d8708d5597baaf12e': {
    name: '1 樓閱覽室', ranges: [['03456', '08:00', '12:00'], ['03456', '13:00', '17:00']],
    url: 'https://www.taimali.gov.tw/home/index.php/about/2020-04-16-07-53-00.html',
  },
  'plis-96bdb053d7e967f965dc': {
    name: '3 樓 K 書中心', ranges: [], url: 'https://www.fonglin.gov.tw/cp.aspx?n=1934',
  },
  'plis-7f6f1af1d74f76b8b82a': {
    name: '4 樓自修研習室', ranges: [],
    url: 'https://www.tnpl.tn.edu.tw/Page/EachPavilionIndex.aspx?id=u5764397187548319569',
  },
  'plis-06504d756c4ec047d449': {
    name: '3 樓讀者自修室', ranges: [['023456', '09:00', '18:00']], url: 'https://lib.bocach.gov.tw/cp.aspx?n=1218',
  },
  'plis-55d667571365c82059b9': { name: '自修室', ranges: [['023456', '08:00', '17:00']] },
  'plis-47d9eb53677ef9688a15': {
    name: '地下 1 樓自修室', ranges: [['23456', '09:00', '21:00'], ['0', '09:00', '17:00']],
    url: 'https://www.nlpi.edu.tw/StandardTemplates/Handlers/FileHandler.ashx?fid=26137ded-fc05-4626-8656-4d9a70770736&no=1&sourceType=0&type=FileUpload',
  },
  'plis-1fc4f3afa8489d59630b': {
    name: '4 樓自習室', ranges: [], url: 'https://lib.bocach.gov.tw/cp.aspx?n=1217',
  },
  'plis-6c7f064db2438bb7406f': {
    name: '自修與閱讀區', ranges: [], url: 'https://lib.bocach.gov.tw/cp.aspx?n=1213',
  },
  'plis-2d3f2c4c3a1113d9887a': {
    name: '3 樓自習室', ranges: [], url: 'https://lib.bocach.gov.tw/cp.aspx?n=1208',
  },
  'plis-9d70717f141dbff4f2b6': {
    name: '3 樓自修室', ranges: [],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=38F41086022F1178',
  },
  'plis-4d0c8d7a33e035e307ff': {
    name: '自修室', ranges: [], url: 'https://libstat.ncl.edu.tw/libraryDataDetail/L3485000',
  },
  'plis-afedb45a9eff2865c224': {
    name: '地下室自修室', ranges: [],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=07BDBA9682DF7079',
  },
  'plis-ed53f27461a95b24573d': {
    name: '1 樓自修區', ranges: [], url: 'https://libstat.ncl.edu.tw/libraryDataDetail/L3351000',
  },
  'plis-452d6d9aa6f6aa4a66f2': {
    name: '自修閱覽區', ranges: [],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000464',
  },
  'plis-7417038e0db9b35c62ea': {
    name: '3 樓自修室', ranges: [['023456', '08:00', '17:00']],
    url: 'https://www.houlong.gov.tw/cp.aspx?n=4134',
  },
  'plis-687f7b5047ffb263f313': {
    name: '3 樓自修室', ranges: [['023456', '08:30', '17:00']], url: 'https://opendata.miaoli.gov.tw/OpenDataDetail.aspx?n=9404&s=1811',
  },
  'plis-eaf18916c54c8e1fffc3': {
    name: '自修室', ranges: [], url: 'https://libstat.ncl.edu.tw/libraryDataDetail/L5229000',
  },
  'plis-2065ea3c3619a2597356': {
    name: 'K 書中心', ranges: [['2345', '09:00', '21:00'], ['0', '09:00', '17:00']],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000006',
  },
  'plis-d5b8a42994a660f05102': {
    name: 'K 書中心', ranges: [], url: 'https://kllib.klcg.gov.tw/cp.aspx?n=7928',
  },
  'plis-65dcee6860c52419f419': {
    name: '自修區', ranges: [], url: 'https://kllib.klcg.gov.tw/cp.aspx?n=7938',
  },
  'plis-e2c2e5a82e7e92aa1179': {
    name: 'K 書室', ranges: [],
    url: 'https://hcplibrary.hchcc.gov.tw/wSite/sp?idPath=4292_4295&mp=1&orgId=016&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-9f7edd85cf79ea635049': {
    name: '2 樓自修區', ranges: [], url: 'https://yilan.e-land.gov.tw/News.aspx?n=18708&sms=16140',
  },
  'plis-5c096392579b74bd371a': {
    name: '2 樓閱覽室', ranges: [['023456', '09:00', '18:00']], url: 'https://jiaosi.e-land.gov.tw/cp.aspx?n=7777',
  },
  'plis-e7082bd66e3f0df57c35': {
    name: '2 樓自修教室', ranges: [], url: 'https://www.nlpi.edu.tw/FileDownLoad/LibraryPublication/20210330155249782388904.pdf#page=2',
  },
  'plis-4b6847d140ab7464db3f': {
    name: '2 樓自習區', ranges: [['2345', '08:30', '20:00'], ['06', '08:30', '17:00']], url: 'https://ilwct.e-land.gov.tw/cp.aspx?n=6620',
  },
  'plis-9bee8536cf45c910547b': {
    name: '2 樓研習教室', ranges: [], url: 'https://www.sanshing.gov.tw/cp.aspx?n=5799&s=2587',
  },
  'plis-c9c0fe185180d1def859': {
    name: '2 樓自修室', ranges: [], url: 'https://www.guanshan.gov.tw/about/about4',
  },
  'plis-f9aa2d362caa1f76eec4': {
    name: '3 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/033',
  },
  'plis-68b3417f5a99cefe007d': {
    name: '1 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/049',
  },
  'plis-942c78ab15d304c768e8': {
    name: '2 樓自修室', ranges: [],
    url: 'https://lib.ylccb.gov.tw/wSite/sp?ctNode=6218&mp=1&orgId=003&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-0e472236b6cd90d7217c': {
    name: '自修區', ranges: [],
    url: 'https://lib.ylccb.gov.tw/wSite/sp?ctNode=6218&mp=1&orgId=021&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-c326876c7e0206c1aba1': {
    name: '10 樓自修區', ranges: [],
    url: 'https://tpml.gov.taipei/News_Content.aspx?n=4F66F55F388033A7&s=72657041F7AA3992&sms=CFFFC938B352678A',
  },
  'plis-a3aa908413cf852b7708': {
    name: '自修區', ranges: [],
    url: 'https://www.tnpl.tn.edu.tw/Page/EachPavilionIndex.aspx?id=u5652998376458763182',
  },
  'plis-094ed6f57775956545a2': {
    name: '3 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/046',
  },
  'plis-7d5f6b4a8aae37204a84': {
    name: '自修室', ranges: [], url: 'https://libstat.ncl.edu.tw/libraryDataDetail/L3457000',
  },
  'plis-50a85fd5bd2678f089ba': {
    name: '1 樓自修室', ranges: [['0123456', '08:00', '22:00']],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=E90637FFE06B2379',
  },
  'plis-097a437159f6a1d10c32': {
    name: '1 樓自習閱覽室（K 書中心）', ranges: [['023456', '08:30', '17:00']],
    url: 'https://lib.ylccb.gov.tw/wSite/sp?ctNode=6218&mp=1&orgId=009&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-44d1777aefba3d40891b': {
    name: '自修室', ranges: [], url: 'https://www.yuanshan.gov.tw/cp.aspx?n=5787',
  },
  'plis-424ebe1541690abe5b92': {
    name: 'B1 讀者自習室', ranges: [['023456', '08:00', '17:00']],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000271',
  },
  'plis-73fa3d8c3a6527be6a48': {
    name: '4 樓自習室', ranges: [['23456', '08:30', '16:45'], ['0', '08:30', '16:30']],
    url: 'https://www.chcg.gov.tw/TSO/getFile.aspx?did=4133&dir=xihu&file=1&file_id=542226&type=3',
  },
  'plis-d4bafe538b622515b304': {
    name: '3 樓自習室', ranges: [['13456', '08:30', '20:30'], ['0', '08:30', '17:00']],
    url: 'https://www.changhua.gov.tw/Content/192',
  },
  'plis-34ea4e3647b8191ffef9': {
    name: '普通閱覽室', ranges: [['23456', '09:00', '20:00'], ['0', '09:00', '17:00']],
    url: 'https://library.chiayi.gov.tw/wSite/sp?xdUrl=/wSite/ApBlock/Library.jsp&orgId=003&mp=1&idPath=5217_5222_5236',
  },
  'plis-24c304d8d8fc5bc58ab9': {
    name: '2 樓自修區', ranges: [],
    url: 'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000476',
  },
  'plis-c45011eb98a75a2b9c10': {
    name: '南豪館 2 樓自修室', ranges: [['023456', '08:30', '17:00']],
    url: 'https://www.lotong.gov.tw/cp.aspx?n=17720',
  },
  'plis-3d795f800ef6fa08fae9': {
    name: '6 樓自修室', ranges: [['2345', '08:00', '20:30'], ['6', '07:00', '20:30'], ['0', '07:00', '17:00']],
    url: 'https://www.tnpl.tn.edu.tw/u4642064804104429342/a1',
  },
  'plis-d6493c0ee9ea1f948cec': {
    name: '自修室', ranges: [['023456', '08:00', '17:30']],
    url: 'https://liouying.tainan.gov.tw/News_Content.aspx?n=20270&s=7717656',
  },
  'plis-12cb176cd411e9d41770': {
    name: '5 樓自修區', ranges: [['023456', '08:00', '17:00']],
    url: 'https://hcplibrary.hchcc.gov.tw/wSite/sp?idPath=4292_4295&mp=1&orgId=012&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-24ed27c19953ccb5f0c4': {
    name: 'C 棟 2 樓自修室', ranges: [['023456', '08:30', '17:00']],
  },
  'plis-703e62be51f0cd3f7e93': {
    name: '3 樓閱覽室', ranges: [['023456', '08:00', '21:00']],
    url: 'https://opendata.miaoli.gov.tw/OpenDataDetail.aspx?n=9404&s=1811',
  },
  'plis-8258ecedb33967785152': {
    name: '自修室', ranges: [['2345', '09:00', '21:00'], ['06', '09:00', '17:00']],
    url: 'https://www.toufen.gov.tw/cp.aspx?n=3043',
  },
  'plis-f3080ccd8c34dad70222': {
    name: '閱覽室（讀者自修室）', ranges: [['12', '08:30', '17:30'], ['03456', '08:30', '21:00']],
    url: 'https://www.phlib.nat.gov.tw/wSite/ct?ctNode=5248&mp=1&xItem=9882',
  },
  'plis-e3c1d8e816d9e6061a7d': {
    name: '南棟 3 樓自修室', ranges: [['023456', '08:00', '21:30']],
    url: 'https://cabkc.kinmen.gov.tw/information?pid=5106&uid=9',
  },
  'plis-8e698a4770cf01e3875e': {
    name: '4 樓自由閱讀區', ranges: [['23456', '08:30', '20:30'], ['0', '08:30', '17:00']],
    url: 'https://www.nthcc.gov.tw/A7_2/content/130',
  },
  'plis-a094b0d4aa7d7722fd03': { name: '自修室', ranges: [['023456', '08:00', '21:00']] },
  'plis-0d8617adcdaa013618d9': {
    name: '7 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/Reader/RegulationContent/20',
  },
  'plis-112e55434de56841e873': {
    name: '5 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/051',
  },
  'plis-8d09da2a8c7fc2f99893': { name: '自修室', ranges: standardTaoyuan },
  'plis-01e95280aebec7eba09c': { name: '自修室', ranges: standardTaoyuan },
  'plis-9c317ee99e20f7ec3cd3': { name: '6 樓自修室', ranges: standardTaoyuan },
  'plis-0670e73215c152add507': {
    name: 'B1 自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/038',
  },
  'plis-62eb0222ac5626717a13': {
    name: 'B1 自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/044',
  },
  'plis-77084e202fe916823f9a': {
    name: '3 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/032',
  },
  'plis-34e3306f3ab833c97a42': {
    name: '3 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/043',
  },
  'plis-6a9da03cdd3715adb30c': {
    name: '4 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/042',
  },
  'plis-3fe72b1ccca37949b0a8': {
    name: '2 樓自修閱覽室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/039',
  },
  'plis-163c307c64aa5fc02e8a': {
    name: '2 樓自修區', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/048',
  },
  'plis-ab3dfbc049455a84068e': {
    name: '自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/047',
  },
  'plis-e13b542aa05bf70e234a': {
    name: '自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/011',
  },
  'plis-62af35b79d7d88c393d7': {
    name: '3 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/027',
  },
  'plis-67ab5e6b0d8d6c9a2e25': {
    name: '6 樓極靜自修區', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/025',
  },
  'plis-dd0e38aa18f750ffcade': { name: 'B1 自修室', ranges: [['123456', '08:30', '21:00'], ['0', '08:30', '17:00']] },
  'plis-07c47313a8f5b473d2bf': {
    name: '3 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/028',
  },
  'plis-79f43b2ba26bb9afade0': { name: '自修室', ranges: standardTaoyuan },
  'plis-99799da6e29815c7da11': { name: '2 樓自修室', ranges: standardTaoyuan },
  'plis-5f74f02b42c06b3fc9d9': {
    name: '自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/016',
  },
  'plis-b4d4a98c101cbfdc3b6d': {
    name: '3 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/015',
  },
  'plis-bb87f2dc7cdcad6eca8b': {
    name: '自修閱覽室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/036',
  },
  'plis-369d482f8c183f32943f': {
    name: '2 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/037',
  },
  'plis-14dcd000784259e3f26c': {
    name: '2 樓自修室', ranges: standardTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/021',
  },
  'plis-1ed4208570aa338878bc': {
    name: '自修室', ranges: shortTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/045',
  },
  'plis-76fd541d0ef4efcbb6ab': {
    name: '自修室', ranges: shortTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/040',
  },
  'plis-9df366887a25b0673ee7': {
    name: '多功能研習教室（自修室）', ranges: shortTaoyuan, url: 'https://www.typl.gov.tw/zh-tw/About/Introduce/04',
  },
  'plis-a38508dd33caf0cfefdc': { name: '自習室', ranges: standardTaoyuan },
  'plis-bb78c5df4d9aa277ab1c': { name: '1 樓自修室', ranges: standardTaoyuan },
  'plis-e94c48945a092b5818d8': { name: '自修室', ranges: [['023456', '08:30', '20:30']] },
  'plis-0d08a9f889b9abeca093': { name: '4 樓自修室', ranges: [['23456', '08:00', '20:00'], ['0', '08:00', '17:00']] },
  'plis-9709456f17abc6c6a512': { name: '自修室', ranges: hsinchuLate, url: hsinchuRules },
  'plis-539f7d3d76b9f2ee658a': { name: '3 樓自修室', ranges: hsinchuLate, url: hsinchuRules },
  'plis-5929930cfc61bd687f1f': { name: '西門自修室', ranges: hsinchuLate, url: hsinchuRules },
  'plis-859b54d11aaf9ac7b9be': { name: '自修室', ranges: [['023456', '09:00', '17:00']], url: hsinchuRules },
  'plis-1d5bc6bb745d6ead49e9': {
    name: '3 樓自修室', ranges: [['0123456', '08:00', '18:00']], url: 'https://www.chunan.gov.tw/cp.aspx?n=11120',
  },
  'plis-708a19a863b754e58e04': {
    name: '2 樓自修室', ranges: [], url: 'https://www.nlpi.edu.tw/FileDownload/LibraryPublication/20160316092629055547.pdf',
  },
  'plis-79a601480d722cb58344': {
    name: '2 樓自修室', ranges: [['0123456', '08:00', '21:00']], url: 'https://www.chunan.gov.tw/cp.aspx?n=4539',
  },
  'plis-b19f4a632868ac1ed335': { name: '3 樓自習室', ranges: [['23456', '08:30', '20:20'], ['0', '08:30', '16:50']] },
  'plis-65e63bfdbf5ce145d999': {
    name: '3 樓自修室', ranges: [['23456', '09:00', '21:00'], ['0', '09:00', '17:00']],
    url: lukangReadingRules,
  },
  'plis-f935063eced556c94ad8': { name: '自修室', ranges: [['2345', '08:30', '18:50'], ['06', '08:30', '16:50']] },
  'plis-66e53f44f93b7f476b11': { name: '3 樓自習室', ranges: [['023456', '08:00', '21:00']] },
  'plis-016c903b9ad9d1b886d6': { name: '讀者自修室', ranges: [['023456', '08:00', '21:00']] },
  'plis-e7aaecf3515c7452935c': { name: '自修室', ranges: [['2345', '08:30', '20:00'], ['06', '08:30', '17:00']] },
  'plis-57c550f79ce262c9b2d6': {
    name: '自修室', ranges: [['2', '09:00', '17:00'], ['03456', '08:00', '21:00']],
    url: 'https://www.tnpl.tn.edu.tw/u5023614168192137398/a1',
  },
  'plis-518cafd6d62c58eabe4d': {
    name: '3 樓自修室', ranges: [['2', '09:00', '17:00'], ['03456', '08:00', '21:00']],
    url: 'https://www.tnpl.tn.edu.tw/page/EachPavilionList.aspx',
  },
  'plis-e1e2bc4b4c8213751baa': {
    name: '自修室', ranges: [['2', '09:00', '17:00'], ['03456', '08:00', '21:00']],
    url: 'https://www.tnpl.tn.edu.tw/page/EachPavilionList.aspx',
  },
  'plis-1b4fab4fae6901d46c23': {
    name: 'B1 溫書窩', ranges: [['23456', '08:30', '21:00'], ['0', '08:30', '17:30']],
    url: 'https://www.tnpl.tn.edu.tw/n14721285094990013329/n1Content',
  },
  'plis-421acf277000ebf61419': {
    name: '2 樓自修室', ranges: [['23456', '08:00', '22:00'], ['0', '08:00', '17:00']],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=7529937011532AE6',
  },
  'plis-e60fc801b70b3694e168': {
    name: '2 樓自修室', ranges: [['23456', '08:00', '21:45'], ['0', '08:00', '17:00']],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=8FBA4D4E79115A99',
  },
  'plis-b8bd9cf1d6684cef5d51': {
    name: '地下室自修室', ranges: [],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=A801D599DAF65CA6',
  },
  'plis-e641450483afbb290910': {
    name: '2 樓自修閱覽室', ranges: [],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=0B1331E5BD08A09E',
  },
  'plis-1134a5363ae37dec5d31': {
    name: '2 樓自修室', ranges: [],
    url: 'https://www.cultural.pthg.gov.tw/library/cp.aspx?n=CDFE6D1C65C796B9&s=C07B5AD700A95E69',
  },
  'plis-387900bcde6ccbe06570': { name: '3 樓閱讀自習室', ranges: [] },
  'plis-3dc026b916c043fe287e': {
    name: '1 樓閱覽區（整修期間）', ranges: [['023456', '08:00', '17:00']],
    url: 'https://www.changkang.gov.tw/news/news1/detail/9834',
  },
  'plis-61f904e8f436ea8fc25d': {
    name: '3 樓自修室', ranges: [['1', '17:00', '20:00'], ['2345', '08:00', '20:00'], ['06', '08:00', '17:00']],
    url: 'https://ctrl.chcg.gov.tw/main/main_act3/main.aspx?act_id=45&main_id=3428',
  },
  'plis-3fb94b86e4de966ba65a': {
    name: '3 樓自修室', ranges: [['123456', '09:00', '20:00'], ['0', '09:00', '17:00']],
    url: 'https://content.yunlin.gov.tw/cp.aspx?n=994',
  },
  'plis-43bc851b4926b0b037f2': {
    name: '2 樓自修室', ranges: [['023456', '08:30', '17:00']],
    url: 'https://lib.ylccb.gov.tw/wSite/sp?ctNode=6218&mp=1&orgId=019&xdUrl=%2FwSite%2FApBlock%2FLibrary.jsp',
  },
  'plis-00bd1306ca6884693919': {
    name: '3 樓讀者自修區', ranges: [['23456', '09:00', '20:00'], ['0', '09:00', '17:00']],
    url: 'https://www.chcg.gov.tw/TSO/hemei/07other/main.aspx?main_id=1193',
  },
  'plis-21b90fd0847520bc7c74': {
    name: '4 樓自修區', ranges: [['2345', '08:30', '20:30'], ['06', '08:30', '17:30']],
    url: 'https://www.chcg.gov.tw/TSO/xianxi/07other/main.aspx?main_id=1986',
  },
  'plis-0fbff29cac66fc6527df': {
    name: '自修室', ranges: [['2345', '08:00', '21:00'], ['06', '08:00', '17:00']],
    url: 'https://files.chcg.gov.tw/files/彰化縣社頭鄉立圖書館圖書資料借閱規定(修正)_114_1090214.pdf',
  },
};

export function libraryStudyHours(id: string): { name: string; slots: Slot[] | null; url?: string } | undefined {
  const hours = studyHours[id];
  if (!hours) return;
  const slots = hours.ranges.flatMap(([days, start, end]) =>
    [...days].map((day) => ({ day: Number(day), start: minutes(start), end: minutes(end) })))
    .sort((first, second) => first.day - second.day || first.start - second.start);
  return { name: hours.name, slots: slots.length ? slots : null, url: hours.url };
}
