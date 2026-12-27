const u = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const photo = {
  audio: {
    pods: "1574920162043-b872873f19c8",
    podsCase: "1606841837239-c5a1a4a07af7",
    overEar: "1505740420928-5e560c06d30e",
    blackOnWhite: "1618366712010-f4ae9c647dcb",
    duo: "1590658268037-6bf12165a8df",
    gold: "1545127398-14699f92334b",
    pink: "1613040809024-b4ef7ba99bc3",
    earpods: "1608156639585-b3a032ef9689",
    corded: "1484704849700-f032a568e944",
    desk: "1641048930621-ab5d225ae5b0",
  },
  phone: {
    fourCases: "1535157412991-2ef801c1748b",
    fourPhones: "1692780256774-198bc0a3bbf0",
    onWood: "1623393884989-cb3663e431c5",
    blueCloth: "1623393937972-4b3102ba8c23",
    mono: "1623393945964-8f5d573f9358",
    group: "1678930427302-381e63fbe826",
    android: "1583291023438-41cef6453b1f",
    hand: "1592320402243-605cc3e935f7",
    dark: "1625102216615-3a61ee26e4db",
    leather: "1594843665794-446ce915d840",
  },
  power: {
    cable: "1585995603413-eb35b5f4a50b",
    greenBank: "1566554738544-d962991c3fee",
    whiteBank: "1760708825913-65a50b3dc39b",
    usb: "1614399113305-a127bb2ca893",
    charger: "1635861321688-b63d28749a82",
    phones: "1644571669401-9ab344866592",
    silver: "1706275399494-fb26bbc5da63",
    greenDevice: "1592318348310-f31b61a931c8",
  },
  watch: {
    dark: "1579586337278-3befd40fd17a",
    gray: "1546868871-7041f2a55e12",
    wrist: "1508685096489-7aacd43bd3b1",
    black: "1624096104992-9b4fa3a279dd",
    twoTone: "1617043983671-adaadcaa2460",
    silverBand: "1434493789847-2f02dc6ca35d",
    whiteBand: "1609096458733-95b38583ac4e",
    g208: "1551816230-ef5deaed4a26",
    time: "1637160151663-a410315e4e75",
    face: "1660844817855-3ecc7ef21f12",
  },
};

export const img = (id, w) => u(id, w);
