// Fotografias e vídeos de bancos de imagem gratuitos (Pexels).
export const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const pxSet = (id: number) =>
  [640, 1024, 1600, 2200].map((w) => `${px(id, w)} ${w}w`).join(", ");

export const PHOTO = {
  heroWarehouse: 4487363,
  emptyDC: 36217325,
  stockedShelves: 4483610,
  walkingAisle: 4483775,
  steelHall: 236698,
  lowAngleBoxes: 27111449,
  metalShelves: 4170172,
  workersBoxes: 4483862,
  carryingBox: 4483774,

  scanTablet: 4484151,
  scanInventory: 4484154,
  scanItems: 4484155,
  tabletBeanie: 4484149,

  clipboardClose: 12234106,
  clipboardLowLight: 7018648,
  clipboardUniform: 7018655,
  checkingInventory: 7018658,
  clipboardShelves: 7018645,

  dockTrailers: 1267325,
  dockRedTruck: 5876475,
  truckWarehouse: 12418935,
  loaderInside: 27490857,
  forklifts: 11500419,

  robotArm: 34207369,
  conveyorAuto: 34222005,
  roboticLab: 29320998,
  modernFacility: 38804512,

  controlRoom: 11783119,
  controlModern: 32529341,
  controlEngineer: 32845700,
  controlTeam: 30481728,

  pickingHigh: 4481329,
  pullingBox: 7019313,
  binsWorker: 31112239,
  binsRacks: 31112250,

  highwayTruck: 34902065,
  trucksForest: 2199293,

  analystScreens: 5831259,
  chartsLaptop: 7947996,

  teamShelves: 4484073,
  teamForklift: 4483556,
  teamPlans: 4483557,
  shipmentsDocs: 6169653,

  aerialLogistics: 24244230,
  aerialPort: 24244234,

  serverLaptop: 1181316,
  serverEngineer: 1181341,
} as const;

export const VIDEO = {
  homeHero: "https://videos.pexels.com/video-files/4477603/4477603-hd_1920_1080_30fps.mp4",
  techHero: "https://videos.pexels.com/video-files/6079421/6079421-hd_1920_1080_24fps.mp4",
  aiHero: "https://videos.pexels.com/video-files/15462319/15462319-hd_1920_1080_30fps.mp4",
  teamClip: "https://videos.pexels.com/video-files/4291727/4291727-hd_1920_1080_25fps.mp4",
} as const;
