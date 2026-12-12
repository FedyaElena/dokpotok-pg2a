window.DOCS = [
 {
  "key": "doc1",
  "fileNames": [
   "1.pdf"
  ],
  "invoiceFile": "1.pdf",
  "invoice": {
   "supplier": "Быстрая доставка",
   "inn": "",
   "number": "210210",
   "date": "30.03.2021",
   "net": 784.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 784.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "30.03.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Быстрая доставка",
    "currency": "USD",
    "amount": 874.0,
    "transport": "В8714030",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "210210",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "В8714030"
     ],
     "amount": [
      "784",
      "784"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 784.0,
    "wrong": 874.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc5",
  "fileNames": [
   "5.pdf"
  ],
  "invoiceFile": "5.pdf",
  "invoice": {
   "supplier": "Быстрая доставка",
   "inn": "",
   "number": "220606",
   "date": "30.09.2022",
   "net": 2131.5,
   "vatRate": 0,
   "vat": 0.0,
   "total": 2131.5,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "30.09.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Быстрая доставка",
    "currency": "EUR",
    "amount": 2131.5,
    "transport": "С8111777",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "220606",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "С8111777"
     ],
     "amount": [
      "2 132",
      "2132"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc6",
  "fileNames": [
   "6.pdf"
  ],
  "invoiceFile": "6.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "43275",
   "date": "02.03.2020",
   "net": 1741.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1741.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 2,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "02.03.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 636.76,
    "transport": "N7202233",
    "payer": "Gulf Shipping",
    "docNo": "43275",
    "desc": "Фрахт",
    "base": "по объему",
    "find": {
     "transport": [
      "N7202233"
     ],
     "amount": [
      "1 591",
      "1591"
     ]
    }
   },
   {
    "date": "02.03.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 954.24,
    "transport": "F2842852",
    "payer": "Gulf Shipping",
    "docNo": "43275",
    "desc": "Фрахт",
    "base": "по объему",
    "find": {
     "transport": [
      "F2842852"
     ],
     "amount": [
      "1 591",
      "1591"
     ]
    }
   },
   {
    "date": "02.03.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 60.03,
    "transport": "N7202233",
    "payer": "Gulf Shipping",
    "docNo": "43275",
    "desc": "Простои",
    "base": "по объему",
    "find": {
     "transport": [
      "N7202233"
     ],
     "amount": [
      "150",
      "150"
     ]
    }
   },
   {
    "date": "02.03.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 89.97,
    "transport": "N7202233",
    "payer": "Gulf Shipping",
    "docNo": "43275",
    "desc": "Простои",
    "base": "по объему",
    "find": {
     "transport": [
      "F2842852"
     ],
     "amount": [
      "150",
      "150"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 3,
    "col": "transport",
    "correct": "F2842852",
    "wrong": "N7202233",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc7",
  "fileNames": [
   "7.pdf"
  ],
  "invoiceFile": "7.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "43648",
   "date": "17.04.2020",
   "net": 1059.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1059.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 2,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "17.04.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 207.6,
    "transport": "N3145589",
    "payer": "Gulf Shipping",
    "docNo": "43648",
    "desc": "Дополнительные услуги",
    "base": "по пропорции",
    "find": {
     "transport": [
      "N3145589"
     ],
     "amount": [
      "1 059",
      "1059"
     ]
    }
   },
   {
    "date": "17.04.2020",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 851.4,
    "transport": "L5915130",
    "payer": "Gulf Shipping",
    "docNo": "43648",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "find": {
     "transport": [
      "L5915130"
     ],
     "amount": [
      "1 059",
      "1059"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "base",
    "correct": "по объему",
    "wrong": "по пропорции",
    "type": "неверная база распределения"
   }
  ]
 },
 {
  "key": "doc14",
  "fileNames": [
   "14.pdf"
  ],
  "invoiceFile": "14.pdf",
  "invoice": {
   "supplier": "КонтТраст",
   "inn": "",
   "number": "42295.2",
   "date": "18.03.2026",
   "net": 73000.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 73000.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "18.03.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "КонтТраст",
    "currency": "RUB",
    "amount": 35000.0,
    "transport": "Х3605394",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "42295.2",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "Х3605394"
     ],
     "amount": [
      "35 000",
      "35000"
     ]
    }
   },
   {
    "date": "18.03.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "КонтТраст",
    "currency": "RUB",
    "amount": 83000.0,
    "transport": "Х3605394",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "42295.2",
    "desc": "Терминальная обработка",
    "base": "",
    "find": {
     "transport": [
      "Х3605394"
     ],
     "amount": [
      "38 000",
      "38000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 1,
    "col": "amount",
    "correct": 38000.0,
    "wrong": 83000.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc17",
  "fileNames": [
   "17.pdf"
  ],
  "invoiceFile": "17.pdf",
  "invoice": {
   "supplier": "КонтТраст",
   "inn": "",
   "number": "43372.2",
   "date": "05.05.2026",
   "net": 114396.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 114396.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "05.05.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "КонтТраст",
    "currency": "RUB",
    "amount": 48000.0,
    "transport": "Z4955994",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "43372.2",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "Z4955994"
     ],
     "amount": [
      "48 000",
      "48000"
     ]
    }
   },
   {
    "date": "05.05.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "КонтТраст",
    "currency": "RUB",
    "amount": 45900.0,
    "transport": "Z4955994",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "43372.2",
    "desc": "Терминальная обработка",
    "base": "",
    "find": {
     "transport": [
      "Z4955994"
     ],
     "amount": [
      "45 900",
      "45900"
     ]
    }
   },
   {
    "date": "05.05.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "КонтТраст",
    "currency": "USD",
    "amount": 20496.0,
    "transport": "Z4955994",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "43372.2",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Z4955994"
     ],
     "amount": [
      "20 496",
      "20496"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 2,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc22",
  "fileNames": [
   "22.pdf"
  ],
  "invoiceFile": "22.pdf",
  "invoice": {
   "supplier": "Delivery Log",
   "inn": "",
   "number": "TW2229-582",
   "date": "20.04.2021",
   "net": 75105.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 75105.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 7,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 5785.0,
    "transport": "Ю8250629",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "Ю8250629"
     ],
     "amount": [
      "5 785",
      "5785"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 1080.68,
    "transport": "S1010101",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Терминальная обработка",
    "base": "по объему",
    "find": {
     "transport": [
      "S1010101"
     ],
     "amount": [
      "7 040",
      "7040"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 1080.68,
    "transport": "R9999999",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Терминальная обработка",
    "base": "по объему",
    "find": {
     "transport": [
      "R9999999"
     ],
     "amount": [
      "7 040",
      "7040"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 1080.68,
    "transport": "Е1529761",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Терминальная обработка",
    "base": "по объему",
    "find": {
     "transport": [
      "Е1529761"
     ],
     "amount": [
      "7 040",
      "7040"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 1080.68,
    "transport": "Ш5328517",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Терминальная обработка",
    "base": "по объему",
    "find": {
     "transport": [
      "Ш5328517"
     ],
     "amount": [
      "7 040",
      "7040"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 1080.68,
    "transport": "Р0434362",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Терминальная обработка",
    "base": "по объему",
    "find": {
     "transport": [
      "Р0434362"
     ],
     "amount": [
      "7 040",
      "7040"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 1080.68,
    "transport": "Ж9404994",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Терминальная обработка",
    "base": "по объему",
    "find": {
     "transport": [
      "Ж9404994"
     ],
     "amount": [
      "7 040",
      "7040"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 555.92,
    "transport": "Ю8250629",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Терминальная обработка",
    "base": "по объему",
    "find": {
     "transport": [
      "Ю8250629"
     ],
     "amount": [
      "7 040",
      "7040"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 588.66,
    "transport": "S1010101",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "S1010101"
     ],
     "amount": [
      "4 080",
      "4080"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 588.66,
    "transport": "R9999999",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "R9999999"
     ],
     "amount": [
      "4 080",
      "4080"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 588.66,
    "transport": "Е1529761",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Е1529761"
     ],
     "amount": [
      "4 080",
      "4080"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 588.66,
    "transport": "Ш5328517",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Ш5328517"
     ],
     "amount": [
      "4 080",
      "4080"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 588.66,
    "transport": "Р0434362",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Р0434362"
     ],
     "amount": [
      "4 080",
      "4080"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 588.66,
    "transport": "Ж9404994",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Ж9404994"
     ],
     "amount": [
      "4 080",
      "4080"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 548.04,
    "transport": "S1010101",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Ю8250629"
     ],
     "amount": [
      "4 080",
      "4080"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 9700.0,
    "transport": "S1010101",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "S1010101"
     ],
     "amount": [
      "58 200",
      "58200"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 9700.0,
    "transport": "R9999999",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "R9999999"
     ],
     "amount": [
      "58 200",
      "58200"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 9700.0,
    "transport": "Е1529761",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "Е1529761"
     ],
     "amount": [
      "58 200",
      "58200"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 9700.0,
    "transport": "Ш5328517",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "Ш5328517"
     ],
     "amount": [
      "58 200",
      "58200"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 9700.0,
    "transport": "Р0434362",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "Р0434362"
     ],
     "amount": [
      "58 200",
      "58200"
     ]
    }
   },
   {
    "date": "20.04.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 9700.0,
    "transport": "Ж9404994",
    "payer": "Best Goods Trader",
    "docNo": "TW2229-582",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "Ж9404994"
     ],
     "amount": [
      "58 200",
      "58200"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 14,
    "col": "transport",
    "correct": "Ю8250629",
    "wrong": "S1010101",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc23",
  "fileNames": [
   "23.pdf"
  ],
  "invoiceFile": "23.pdf",
  "invoice": {
   "supplier": "Delivery Log",
   "inn": "",
   "number": "HH5316-215",
   "date": "02.07.2021",
   "net": 6425.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 6425.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "02.07.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 4625.0,
    "transport": "В3921516",
    "payer": "Best Goods Trader",
    "docNo": "HH5316-215",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "В3921516"
     ],
     "amount": [
      "6 425",
      "6425"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 6425.0,
    "wrong": 4625.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc26",
  "fileNames": [
   "26.pdf"
  ],
  "invoiceFile": "26.pdf",
  "invoice": {
   "supplier": "Delivery Log",
   "inn": "",
   "number": "TR9041-478",
   "date": "31.05.2021",
   "net": 245.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 245.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 8,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "31.05.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 31.49,
    "transport": "О0060063",
    "payer": "Best Goods Trader",
    "docNo": "TR9041-478",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "find": {
     "transport": [
      "О0060063"
     ],
     "amount": [
      "245",
      "245"
     ]
    }
   },
   {
    "date": "31.05.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 31.49,
    "transport": "Ч6213707",
    "payer": "Best Goods Trader",
    "docNo": "TR9041-478",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "find": {
     "transport": [
      "Ч6213707"
     ],
     "amount": [
      "245",
      "245"
     ]
    }
   },
   {
    "date": "31.05.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 31.49,
    "transport": "З7631913",
    "payer": "Best Goods Trader",
    "docNo": "TR9041-478",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "find": {
     "transport": [
      "З7631913"
     ],
     "amount": [
      "245",
      "245"
     ]
    }
   },
   {
    "date": "31.05.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 31.49,
    "transport": "Л3158214",
    "payer": "Best Goods Trader",
    "docNo": "TR9041-478",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "find": {
     "transport": [
      "Л3158214"
     ],
     "amount": [
      "245",
      "245"
     ]
    }
   },
   {
    "date": "31.05.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 31.49,
    "transport": "В3267370",
    "payer": "Best Goods Trader",
    "docNo": "TR9041-478",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "find": {
     "transport": [
      "В3267370"
     ],
     "amount": [
      "245",
      "245"
     ]
    }
   },
   {
    "date": "31.05.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 31.49,
    "transport": "E5555555",
    "payer": "Best Goods Trader",
    "docNo": "TR9041-478",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "find": {
     "transport": [
      "E5555555"
     ],
     "amount": [
      "245",
      "245"
     ]
    }
   },
   {
    "date": "31.05.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 24.55,
    "transport": "F6666666",
    "payer": "Best Goods Trader",
    "docNo": "TR9041-478",
    "desc": "Дополнительные услуги",
    "base": "по весу",
    "find": {
     "transport": [
      "F6666666"
     ],
     "amount": [
      "245",
      "245"
     ]
    }
   },
   {
    "date": "31.05.2021",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 31.51,
    "transport": "G7777777",
    "payer": "Best Goods Trader",
    "docNo": "TR9041-478",
    "desc": "Дополнительные услуги",
    "base": "по объему",
    "find": {
     "transport": [
      "G7777777"
     ],
     "amount": [
      "245",
      "245"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 6,
    "col": "base",
    "correct": "по объему",
    "wrong": "по весу",
    "type": "неверная база распределения"
   }
  ]
 },
 {
  "key": "doc49",
  "fileNames": [
   "49.pdf"
  ],
  "invoiceFile": "49.pdf",
  "invoice": {
   "supplier": "Фрахт-Лог",
   "inn": "",
   "number": "228",
   "date": "20.07.2023",
   "net": 261249.99,
   "vatRate": 20,
   "vat": 52250.01,
   "total": 313500.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 4,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 21666.67,
    "transport": "У4946611",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "У4946611"
     ],
     "amount": [
      "26 000",
      "26000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 8333.33,
    "transport": "У4946611",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "У4946611"
     ],
     "amount": [
      "10 000",
      "10000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 35833.33,
    "transport": "У4946611",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "У4946611"
     ],
     "amount": [
      "43 000",
      "43000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 21666.67,
    "transport": "Ф8194143",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "Ф8194143"
     ],
     "amount": [
      "26 000",
      "26000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 8333.33,
    "transport": "Ф8194143",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Ф8194143"
     ],
     "amount": [
      "10 000",
      "10000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 35833.33,
    "transport": "Ф8194143",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "Ф8194143"
     ],
     "amount": [
      "43 000",
      "43000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 2083.33,
    "transport": "Ф8194143",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Ф8194143"
     ],
     "amount": [
      "2 500",
      "2500"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 21666.67,
    "transport": "Я2149448",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "Я2149448"
     ],
     "amount": [
      "26 000",
      "26000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 8333.33,
    "transport": "Я2149448",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Я2149448"
     ],
     "amount": [
      "10 000",
      "10000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 35833.33,
    "transport": "О1054402",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "Я2149448"
     ],
     "amount": [
      "43 000",
      "43000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 21666.67,
    "transport": "О1054402",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "О1054402"
     ],
     "amount": [
      "26 000",
      "26000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 4166.67,
    "transport": "О1054402",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "О1054402"
     ],
     "amount": [
      "5 000",
      "5000"
     ]
    }
   },
   {
    "date": "20.07.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 35833.33,
    "transport": "О1054402",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "228",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "О1054402"
     ],
     "amount": [
      "43 000",
      "43000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 9,
    "col": "transport",
    "correct": "Я2149448",
    "wrong": "О1054402",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc51",
  "fileNames": [
   "51.pdf"
  ],
  "invoiceFile": "51.pdf",
  "invoice": {
   "supplier": "Фрахт-Лог",
   "inn": "",
   "number": "305",
   "date": "25.08.2023",
   "net": 232333.32,
   "vatRate": 20,
   "vat": 46466.68,
   "total": 278800.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 3,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 21666.67,
    "transport": "З1428450",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "З1428450"
     ],
     "amount": [
      "26 000",
      "26000"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 24999.99,
    "transport": "З1428450",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "З1428450"
     ],
     "amount": [
      "30 000",
      "30000"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 35833.33,
    "transport": "З1428450",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "З1428450"
     ],
     "amount": [
      "43 000",
      "43000"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 5666.67,
    "transport": "З1428450",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "З1428450"
     ],
     "amount": [
      "6 800",
      "6800"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 21666.67,
    "transport": "Е3632665",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "Е3632665"
     ],
     "amount": [
      "26 000",
      "26000"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 20833.33,
    "transport": "Е3632665",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Е3632665"
     ],
     "amount": [
      "25 000",
      "25000"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 35833.33,
    "transport": "Е3632665",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "Е3632665"
     ],
     "amount": [
      "43 000",
      "43000"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 21666.67,
    "transport": "Р4642928",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "Р4642928"
     ],
     "amount": [
      "26 000",
      "26000"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "USD",
    "amount": 8333.33,
    "transport": "Р4642928",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Р4642928"
     ],
     "amount": [
      "10 000",
      "10000"
     ]
    }
   },
   {
    "date": "25.08.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 35833.33,
    "transport": "Р4642928",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "305",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "Р4642928"
     ],
     "amount": [
      "43 000",
      "43000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 8,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc52",
  "fileNames": [
   "52.pdf"
  ],
  "invoiceFile": "52.pdf",
  "invoice": {
   "supplier": "Фрахт-Лог",
   "inn": "",
   "number": "407",
   "date": "19.10.2023",
   "net": 379250.01,
   "vatRate": 20,
   "vat": 75849.99,
   "total": 455100.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 5,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 30833.33,
    "transport": "М2594478",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "М2594478"
     ],
     "amount": [
      "37 000",
      "37000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 34166.67,
    "transport": "М2594478",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "М2594478"
     ],
     "amount": [
      "41 000",
      "41000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 2833.33,
    "transport": "М2594478",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "М2594478"
     ],
     "amount": [
      "3 400",
      "3400"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 30833.33,
    "transport": "Г7300706",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "Г7300706"
     ],
     "amount": [
      "37 000",
      "37000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 6666.67,
    "transport": "Г7300706",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Г7300706"
     ],
     "amount": [
      "8 000",
      "8000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 34166.67,
    "transport": "Г7300706",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "Г7300706"
     ],
     "amount": [
      "41 000",
      "41000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 30833.33,
    "transport": "С0870224",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "С0870224"
     ],
     "amount": [
      "37 000",
      "37000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 6666.67,
    "transport": "С0870224",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "С0870224"
     ],
     "amount": [
      "8 000",
      "8000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 34166.67,
    "transport": "С0870224",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "С0870224"
     ],
     "amount": [
      "41 000",
      "41000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 30833.33,
    "transport": "А6000201",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "А6000201"
     ],
     "amount": [
      "37 000",
      "37000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 6666.67,
    "transport": "А6000201",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "А6000201"
     ],
     "amount": [
      "8 000",
      "8000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 34166.67,
    "transport": "А6000201",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "А6000201"
     ],
     "amount": [
      "41 000",
      "41000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 5666.67,
    "transport": "А6000201",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "А6000201"
     ],
     "amount": [
      "6 800",
      "6800"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 29166.67,
    "transport": "С0870224",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "Р2309030"
     ],
     "amount": [
      "35 000",
      "35000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 3333.33,
    "transport": "Р2309030",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Р2309030"
     ],
     "amount": [
      "4 000",
      "4000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 34166.67,
    "transport": "Р2309030",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "Р2309030"
     ],
     "amount": [
      "41 000",
      "41000"
     ]
    }
   },
   {
    "date": "19.10.2023",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 24083.33,
    "transport": "Р2309030",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "407",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Р2309030"
     ],
     "amount": [
      "28 900",
      "28900"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 13,
    "col": "transport",
    "correct": "Р2309030",
    "wrong": "С0870224",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc66",
  "fileNames": [
   "66.pdf"
  ],
  "invoiceFile": "66.pdf",
  "invoice": {
   "supplier": "NAS Cargo",
   "inn": "",
   "number": "88/SZ",
   "date": "03.03.2025",
   "net": 1700.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1700.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 5,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "03.03.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 340.0,
    "transport": "Ч4821905",
    "payer": "",
    "docNo": "88/SZ",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Ч4821905"
     ],
     "amount": [
      "340",
      "340"
     ]
    }
   },
   {
    "date": "03.03.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 340.0,
    "transport": "Ш3178264",
    "payer": "",
    "docNo": "88/SZ",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Ш3178264"
     ],
     "amount": [
      "340",
      "340"
     ]
    }
   },
   {
    "date": "03.03.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 340.0,
    "transport": "Щ5094731",
    "payer": "",
    "docNo": "88/SZ",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Щ5094731"
     ],
     "amount": [
      "340",
      "340"
     ]
    }
   },
   {
    "date": "03.03.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 430.0,
    "transport": "Э8352960",
    "payer": "",
    "docNo": "88/SZ",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Э8352960"
     ],
     "amount": [
      "340",
      "340"
     ]
    }
   },
   {
    "date": "03.03.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 340.0,
    "transport": "Ю2740583",
    "payer": "",
    "docNo": "88/SZ",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Ю2740583"
     ],
     "amount": [
      "340",
      "340"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 3,
    "col": "amount",
    "correct": 340.0,
    "wrong": 430.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc72",
  "fileNames": [
   "72.pdf"
  ],
  "invoiceFile": "72.pdf",
  "invoice": {
   "supplier": "NAS Cargo",
   "inn": "",
   "number": "35586/MG",
   "date": "14.11.2024",
   "net": 1500.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1500.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 4,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "14.11.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 375.0,
    "transport": "Я2048299",
    "payer": "Al Hilal Maritime Services",
    "docNo": "35586/MG",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Я2048299"
     ],
     "amount": [
      "375",
      "375"
     ]
    }
   },
   {
    "date": "14.11.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 375.0,
    "transport": "G2846391",
    "payer": "Al Hilal Maritime Services",
    "docNo": "35586/MG",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "G2846391"
     ],
     "amount": [
      "375",
      "375"
     ]
    }
   },
   {
    "date": "14.11.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "EUR",
    "amount": 375.0,
    "transport": "H7591482",
    "payer": "Al Hilal Maritime Services",
    "docNo": "35586/MG",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "H7591482"
     ],
     "amount": [
      "375",
      "375"
     ]
    }
   },
   {
    "date": "14.11.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "NAS Cargo",
    "currency": "USD",
    "amount": 375.0,
    "transport": "K5038264",
    "payer": "Al Hilal Maritime Services",
    "docNo": "35586/MG",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "K5038264"
     ],
     "amount": [
      "375",
      "375"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 2,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc77",
  "fileNames": [
   "77.pdf"
  ],
  "invoiceFile": "77.pdf",
  "invoice": {
   "supplier": "Скайлайн Лоджистикс",
   "inn": "",
   "number": "A202564/260012",
   "date": "27.05.2026",
   "net": 2249159.71,
   "vatRate": 0,
   "vat": 0.0,
   "total": 2249159.71,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "27.05.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Скайлайн Лоджистикс",
    "currency": "RUB",
    "amount": 2429160.71,
    "transport": "D0788097",
    "payer": "КАРГОИМПОРТ",
    "docNo": "A202564/260012",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "D0788097"
     ],
     "amount": [
      "2 249 160",
      "2249160"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 2249159.71,
    "wrong": 2429160.71,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc81",
  "fileNames": [
   "81.pdf"
  ],
  "invoiceFile": "81.pdf",
  "invoice": {
   "supplier": "Скайлайн Лоджистикс",
   "inn": "",
   "number": "A202564/260015",
   "date": "07.07.2026",
   "net": 351161.37,
   "vatRate": 0,
   "vat": 0.0,
   "total": 351161.37,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "07.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Скайлайн Лоджистикс",
    "currency": "USD",
    "amount": 351161.37,
    "transport": "R4543421",
    "payer": "КАРГОИМПОРТ",
    "docNo": "A202564/260015",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "R4543421"
     ],
     "amount": [
      "351 161",
      "351161"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc85",
  "fileNames": [
   "85.pdf"
  ],
  "invoiceFile": "85.pdf",
  "invoice": {
   "supplier": "TWZ Freight",
   "inn": "",
   "number": "1406/1",
   "date": "14.06.2024",
   "net": 147631.35,
   "vatRate": 0,
   "vat": 0.0,
   "total": 147631.35,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 27,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 24059.95,
    "transport": "Д2946531",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Д2946531"
     ],
     "amount": [
      "24 060",
      "24060"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 5912.4,
    "transport": "А6208037",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "А6208037"
     ],
     "amount": [
      "5 912",
      "5912"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1347.8,
    "transport": "Ю2337488",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ю2337488"
     ],
     "amount": [
      "1 348",
      "1348"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1388.98,
    "transport": "Х9854225",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Х9854225"
     ],
     "amount": [
      "1 389",
      "1389"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1967.6,
    "transport": "Р7780557",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Р7780557"
     ],
     "amount": [
      "1 968",
      "1968"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 12070.1,
    "transport": "Ф1568999",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ф1568999"
     ],
     "amount": [
      "12 070",
      "12070"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3070.4,
    "transport": "А9424322",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "А9424322"
     ],
     "amount": [
      "3 070",
      "3070"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4351.0,
    "transport": "Л9125716",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Л9125716"
     ],
     "amount": [
      "4 351",
      "4351"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3374.3,
    "transport": "У2817012",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "У2817012"
     ],
     "amount": [
      "3 374",
      "3374"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 850.2,
    "transport": "М0643529",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "М0643529"
     ],
     "amount": [
      "850",
      "850"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 630.0,
    "transport": "Р4662122",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Р4662122"
     ],
     "amount": [
      "630",
      "630"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1738.3,
    "transport": "Ф8085510",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ф8085510"
     ],
     "amount": [
      "1 738",
      "1738"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 10538.2,
    "transport": "Л6565049",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Л6565049"
     ],
     "amount": [
      "10 538",
      "10538"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2076.0,
    "transport": "З1541169",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "З1541169"
     ],
     "amount": [
      "2 076",
      "2076"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8816.9,
    "transport": "Я2777639",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Я2777639"
     ],
     "amount": [
      "8 817",
      "8817"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 11923.5,
    "transport": "Г3806445",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Г3806445"
     ],
     "amount": [
      "11 924",
      "11924"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2319.0,
    "transport": "Е6220808",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Е6220808"
     ],
     "amount": [
      "2 319",
      "2319"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3672.0,
    "transport": "Д4278731",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Д4278731"
     ],
     "amount": [
      "3 672",
      "3672"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2284.0,
    "transport": "D5070128",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "О0603267"
     ],
     "amount": [
      "2 284",
      "2284"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 5687.72,
    "transport": "D5070128",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "D5070128"
     ],
     "amount": [
      "5 688",
      "5688"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2976.0,
    "transport": "Y4772722",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Y4772722"
     ],
     "amount": [
      "2 976",
      "2976"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 5409.4,
    "transport": "D2878495",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "D2878495"
     ],
     "amount": [
      "5 409",
      "5409"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 6757.0,
    "transport": "T3372565",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "T3372565"
     ],
     "amount": [
      "6 757",
      "6757"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 692.5,
    "transport": "C6390917",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "C6390917"
     ],
     "amount": [
      "692",
      "692"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8122.2,
    "transport": "C3737541",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "C3737541"
     ],
     "amount": [
      "8 122",
      "8122"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 13469.4,
    "transport": "S5585303",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "S5585303"
     ],
     "amount": [
      "13 469",
      "13469"
     ]
    }
   },
   {
    "date": "14.06.2024",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2126.5,
    "transport": "W8625578",
    "payer": "BASL",
    "docNo": "1406/1",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "W8625578"
     ],
     "amount": [
      "2 126",
      "2126"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 18,
    "col": "transport",
    "correct": "О0603267",
    "wrong": "D5070128",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc86",
  "fileNames": [
   "86.pdf"
  ],
  "invoiceFile": "86.pdf",
  "invoice": {
   "supplier": "TWZ Freight",
   "inn": "",
   "number": "1512/1-25",
   "date": "18.12.2025",
   "net": 224274.3,
   "vatRate": 0,
   "vat": 0.0,
   "total": 224274.3,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 22,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 9809.2,
    "transport": "С4478801",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "С4478801"
     ],
     "amount": [
      "9 809",
      "9809"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 21315.2,
    "transport": "Ш6539112",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ш6539112"
     ],
     "amount": [
      "21 315",
      "21315"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8861.0,
    "transport": "К4313345",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "К4313345"
     ],
     "amount": [
      "8 861",
      "8861"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 11237.0,
    "transport": "О3295471",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "О3295471"
     ],
     "amount": [
      "11 237",
      "11237"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4973.6,
    "transport": "Ч7352113",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ч7352113"
     ],
     "amount": [
      "4 974",
      "4974"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 7423.0,
    "transport": "Щ1515319",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Щ1515319"
     ],
     "amount": [
      "7 423",
      "7423"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 2129.0,
    "transport": "Е4573190",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Е4573190"
     ],
     "amount": [
      "2 129",
      "2129"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 42.28,
    "transport": "Й5963763",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "find": {
     "transport": [
      "Й5963763"
     ],
     "amount": [
      "8 144",
      "8144"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 8101.72,
    "transport": "М4653507",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "по весу",
    "find": {
     "transport": [
      "М4653507"
     ],
     "amount": [
      "8 144",
      "8144"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3715.3,
    "transport": "Ч7747307",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ч7747307"
     ],
     "amount": [
      "3 715",
      "3715"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 19615.0,
    "transport": "Е3138282",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Е3138282"
     ],
     "amount": [
      "19 615",
      "19615"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4911.0,
    "transport": "Ъ1042374",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ъ1042374"
     ],
     "amount": [
      "4 911",
      "4911"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1170.0,
    "transport": "З2263712",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "З2263712"
     ],
     "amount": [
      "1 170",
      "1170"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 28963.0,
    "transport": "В2521696",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "В2521696"
     ],
     "amount": [
      "28 963",
      "28963"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 20931.0,
    "transport": "К1719059",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "К1719059"
     ],
     "amount": [
      "20 931",
      "20931"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 18562.0,
    "transport": "Щ7690791",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Щ7690791"
     ],
     "amount": [
      "18 562",
      "18562"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 480.0,
    "transport": "К9454044",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "К9454044"
     ],
     "amount": [
      "480",
      "480"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3379.0,
    "transport": "Л8736337",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Л8736337"
     ],
     "amount": [
      "3 379",
      "3379"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1180.0,
    "transport": "Ь2763348",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ь2763348"
     ],
     "amount": [
      "1 180",
      "1180"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 19162.0,
    "transport": "Ю6347938",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Ю6347938"
     ],
     "amount": [
      "19 162",
      "19162"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 14553.0,
    "transport": "Я3496941",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Я3496941"
     ],
     "amount": [
      "14 553",
      "14553"
     ]
    }
   },
   {
    "date": "18.12.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 13761.0,
    "transport": "Л3243716",
    "payer": "BASL",
    "docNo": "1512/1-25",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Л3243716"
     ],
     "amount": [
      "13 761",
      "13761"
     ]
    }
   }
  ],
  "_errors": []
 },
 {
  "key": "doc106",
  "fileNames": [
   "106.pdf"
  ],
  "invoiceFile": "106.pdf",
  "invoice": {
   "supplier": "Delivery Log",
   "inn": "",
   "number": "KD0972-055",
   "date": "03.02.2025",
   "net": 15808.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 15808.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 2,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "03.02.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 7904.0,
    "transport": "Ъ4316212",
    "payer": "Best Goods Trader",
    "docNo": "KD0972-055",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "Ъ4316212"
     ],
     "amount": [
      "15 808",
      "15808"
     ]
    }
   },
   {
    "date": "03.02.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Delivery Log",
    "currency": "USD",
    "amount": 7904.0,
    "transport": "Ё3160297",
    "payer": "Best Goods Trader",
    "docNo": "KD0972-055",
    "desc": "Фрахт",
    "base": "по количеству",
    "find": {
     "transport": [
      "Ё3160297"
     ],
     "amount": [
      "15 808",
      "15808"
     ]
    }
   }
  ],
  "_errors": []
 },
 {
  "key": "doc111",
  "fileNames": [
   "111.pdf"
  ],
  "invoiceFile": "111.pdf",
  "invoice": {
   "supplier": "TWZ Freight",
   "inn": "",
   "number": "0108/1-26",
   "date": "04.08.2026",
   "net": 64567.64,
   "vatRate": 0,
   "vat": 0.0,
   "total": 64567.64,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 19,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 485.0,
    "transport": "L7219757",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "L7219757"
     ],
     "amount": [
      "485",
      "485"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4075.17,
    "transport": "W4110937",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "find": {
     "transport": [
      "W4110937"
     ],
     "amount": [
      "4 873",
      "4873"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 797.83,
    "transport": "P6360146",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "find": {
     "transport": [
      "P6360146"
     ],
     "amount": [
      "4 873",
      "4873"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 23665.0,
    "transport": "O3519821",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "O3519821"
     ],
     "amount": [
      "23 665",
      "23665"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3355.27,
    "transport": "Y6477017",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "find": {
     "transport": [
      "Y6477017"
     ],
     "amount": [
      "3 621",
      "3621"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 265.73,
    "transport": "O6784892",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "по весу",
    "find": {
     "transport": [
      "O6784892"
     ],
     "amount": [
      "3 621",
      "3621"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1576.0,
    "transport": "O5882197",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "O5882197"
     ],
     "amount": [
      "1 576",
      "1576"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 4959.0,
    "transport": "N4620432",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "N4620432"
     ],
     "amount": [
      "4 959",
      "4959"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1441.64,
    "transport": "H9553878",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "H9553878"
     ],
     "amount": [
      "1 442",
      "1442"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 7368.0,
    "transport": "R0044124",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "R0044124"
     ],
     "amount": [
      "7 368",
      "7368"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3823.0,
    "transport": "O3666220",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "O3666220"
     ],
     "amount": [
      "3 823",
      "3823"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3420.0,
    "transport": "C9052119",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "C9052119"
     ],
     "amount": [
      "3 420",
      "3420"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 330.0,
    "transport": "B0297507",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "B0297507"
     ],
     "amount": [
      "330",
      "330"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1216.0,
    "transport": "T2578493",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "T2578493"
     ],
     "amount": [
      "1 216",
      "1216"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 1610.0,
    "transport": "D1933346",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "D1933346"
     ],
     "amount": [
      "1 610",
      "1610"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 3595.0,
    "transport": "Z6460567",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Z6460567"
     ],
     "amount": [
      "3 595",
      "3595"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 985.0,
    "transport": "A2719584",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "A2719584"
     ],
     "amount": [
      "985",
      "985"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 985.0,
    "transport": "A2402370",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "A2402370"
     ],
     "amount": [
      "985",
      "985"
     ]
    }
   },
   {
    "date": "04.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "TWZ Freight",
    "currency": "USD",
    "amount": 615.0,
    "transport": "C8093521",
    "payer": "BASL",
    "docNo": "0108/1-26",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "C8093521"
     ],
     "amount": [
      "615",
      "615"
     ]
    }
   }
  ],
  "_errors": []
 },
 {
  "key": "doc122",
  "fileNames": [
   "122.pdf"
  ],
  "invoiceFile": "122.pdf",
  "invoice": {
   "supplier": "Мультимодальные решения",
   "inn": "",
   "number": "Ж1985-98",
   "date": "11.06.2026",
   "net": 8000.0,
   "vatRate": 22,
   "vat": 1760.0,
   "total": 8000.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "11.06.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Мультимодальные решения",
    "currency": "RUB",
    "amount": 800.0,
    "transport": "Y2401685",
    "payer": "Торг и Импорт",
    "docNo": "Ж1985-98",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Y2401685"
     ],
     "amount": [
      "8 000",
      "8000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 8000.0,
    "wrong": 800.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc139",
  "fileNames": [
   "139.pdf"
  ],
  "invoiceFile": "139.pdf",
  "invoice": {
   "supplier": "Фрахт-Лог",
   "inn": "",
   "number": "379",
   "date": "08.09.2026",
   "net": 165737.7,
   "vatRate": 22,
   "vat": 36462.3,
   "total": 202200.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "08.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 42622.95,
    "transport": "L8972524",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "379",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "L8972524"
     ],
     "amount": [
      "52 000",
      "52000"
     ]
    }
   },
   {
    "date": "08.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "RUB",
    "amount": 117213.11,
    "transport": "L8972524",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "379",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "L8972524"
     ],
     "amount": [
      "143 000",
      "143000"
     ]
    }
   },
   {
    "date": "08.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Фрахт-Лог",
    "currency": "USD",
    "amount": 5901.64,
    "transport": "L8972524",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "379",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "L8972524"
     ],
     "amount": [
      "7 200",
      "7200"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 2,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc143",
  "fileNames": [
   "143.pdf"
  ],
  "invoiceFile": "143.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "56228",
   "date": "18.08.2026",
   "net": 8450.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 8450.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "18.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "USD",
    "amount": 4850.0,
    "transport": "V9363711",
    "payer": "BASL",
    "docNo": "56228",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "V9363711"
     ],
     "amount": [
      "8 450",
      "8450"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 8450.0,
    "wrong": 4850.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc148",
  "fileNames": [
   "148.pdf"
  ],
  "invoiceFile": "148.pdf",
  "invoice": {
   "supplier": "Compass Shipping",
   "inn": "",
   "number": "56284",
   "date": "02.09.2026",
   "net": 7750.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 7750.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "02.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Compass Shipping",
    "currency": "EUR",
    "amount": 7750.0,
    "transport": "X2393972",
    "payer": "BASL",
    "docNo": "56284",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "X2393972"
     ],
     "amount": [
      "7 750",
      "7750"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc152",
  "fileNames": [
   "152.pdf"
  ],
  "invoiceFile": "152.pdf",
  "invoice": {
   "supplier": "Быстрая доставка",
   "inn": "",
   "number": "250369",
   "date": "14.05.2025",
   "net": 1289.3,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1289.3,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "14.05.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Быстрая доставка",
    "currency": "USD",
    "amount": 2189.3,
    "transport": "Ы0006233",
    "payer": "ТЕХНОСТАРПРОЕКТ",
    "docNo": "250369",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "Ы0006233"
     ],
     "amount": [
      "1 289",
      "1289"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 1289.3,
    "wrong": 2189.3,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc169",
  "fileNames": [
   "169.pdf"
  ],
  "invoiceFile": "169.pdf",
  "invoice": {
   "supplier": "Скайлайн Лоджистикс",
   "inn": "",
   "number": "A202564/250003",
   "date": "20.10.2025",
   "net": 469906.18,
   "vatRate": 0,
   "vat": 0.0,
   "total": 469906.18,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "20.10.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Скайлайн Лоджистикс",
    "currency": "USD",
    "amount": 469906.18,
    "transport": "L5527725",
    "payer": "КАРГОИМПОРТ",
    "docNo": "A202564/250003",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "L5527725"
     ],
     "amount": [
      "469 906",
      "469906"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc173",
  "fileNames": [
   "173.pdf"
  ],
  "invoiceFile": "173.pdf",
  "invoice": {
   "supplier": "Скайлайн Лоджистикс",
   "inn": "",
   "number": "A202564/250008",
   "date": "06.11.2025",
   "net": 812269.83,
   "vatRate": 0,
   "vat": 0.0,
   "total": 812269.83,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "06.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Скайлайн Лоджистикс",
    "currency": "RUB",
    "amount": 182270.83,
    "transport": "J1201600",
    "payer": "КАРГОИМПОРТ",
    "docNo": "A202564/250008",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "J1201600"
     ],
     "amount": [
      "812 270",
      "812270"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 812269.83,
    "wrong": 182270.83,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc196",
  "fileNames": [
   "196.pdf"
  ],
  "invoiceFile": "196.pdf",
  "invoice": {
   "supplier": "Fast Freight",
   "inn": "",
   "number": "UJ2265-629840",
   "date": "13.04.2026",
   "net": 675.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 675.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "13.04.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Fast Freight",
    "currency": "EUR",
    "amount": 675.0,
    "transport": "R1092387",
    "payer": "Best Goods Trader",
    "docNo": "UJ2265-629840",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "R1092387"
     ],
     "amount": [
      "675",
      "675"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc200",
  "fileNames": [
   "200.pdf"
  ],
  "invoiceFile": "200.pdf",
  "invoice": {
   "supplier": "Fast Freight",
   "inn": "",
   "number": "FY1690-325708",
   "date": "14.05.2026",
   "net": 11400.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 11400.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "14.05.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Fast Freight",
    "currency": "USD",
    "amount": 14100.0,
    "transport": "Z7968977",
    "payer": "Best Goods Trader",
    "docNo": "FY1690-325708",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Z7968977"
     ],
     "amount": [
      "11 400",
      "11400"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 11400.0,
    "wrong": 14100.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc205",
  "fileNames": [
   "205.pdf"
  ],
  "invoiceFile": "205.pdf",
  "invoice": {
   "supplier": "Great Shipper",
   "inn": "",
   "number": "AT001_0318",
   "date": "22.02.2026",
   "net": 2142.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 2142.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "22.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Great Shipper",
    "currency": "EUR",
    "amount": 1700.0,
    "transport": "A9969036",
    "payer": "Trade Link",
    "docNo": "AT001_0318",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "A9969036"
     ],
     "amount": [
      "1 700",
      "1700"
     ]
    }
   },
   {
    "date": "22.02.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Great Shipper",
    "currency": "USD",
    "amount": 442.0,
    "transport": "A9969036",
    "payer": "Trade Link",
    "docNo": "AT001_0318",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "A9969036"
     ],
     "amount": [
      "442",
      "442"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc212",
  "fileNames": [
   "212.pdf"
  ],
  "invoiceFile": "212.pdf",
  "invoice": {
   "supplier": "Transly",
   "inn": "",
   "number": "1280",
   "date": "06.08.2026",
   "net": 330.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 330.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "06.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Transly",
    "currency": "USD",
    "amount": 820.0,
    "transport": "B8529297",
    "payer": "Strategic Import",
    "docNo": "1280",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "B8529297"
     ],
     "amount": [
      "280",
      "280"
     ]
    }
   },
   {
    "date": "06.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Transly",
    "currency": "USD",
    "amount": 50.0,
    "transport": "B8529297",
    "payer": "Strategic Import",
    "docNo": "1280",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "B8529297"
     ],
     "amount": [
      "50",
      "50"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 280.0,
    "wrong": 820.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc218",
  "fileNames": [
   "218.pdf"
  ],
  "invoiceFile": "218.pdf",
  "invoice": {
   "supplier": "Transly",
   "inn": "",
   "number": "1719",
   "date": "20.07.2026",
   "net": 895.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 895.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "20.07.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Transly",
    "currency": "EUR",
    "amount": 895.0,
    "transport": "M8002964",
    "payer": "Strategic Import",
    "docNo": "1719",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "M8002964"
     ],
     "amount": [
      "895",
      "895"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc245",
  "fileNames": [
   "245.pdf"
  ],
  "invoiceFile": "245.pdf",
  "invoice": {
   "supplier": "Карго-Транс",
   "inn": "",
   "number": "",
   "date": "03.08.2026",
   "net": 1511420.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1511420.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "03.08.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Карго-Транс",
    "currency": "RUB",
    "amount": 5111420.0,
    "transport": "M2797626",
    "payer": "Мастер Импорта",
    "docNo": "",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "M2797626"
     ],
     "amount": [
      "1 511 420",
      "1511420"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 1511420.0,
    "wrong": 5111420.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc250",
  "fileNames": [
   "250.pdf"
  ],
  "invoiceFile": "250.pdf",
  "invoice": {
   "supplier": "Карго-Транс",
   "inn": "",
   "number": "PKB83988463",
   "date": "11.09.2026",
   "net": 125975.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 125975.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "11.09.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Карго-Транс",
    "currency": "USD",
    "amount": 125975.0,
    "transport": "E2712329",
    "payer": "Мастер Импорта",
    "docNo": "PKB83988463",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "E2712329"
     ],
     "amount": [
      "125 975",
      "125975"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc254",
  "fileNames": [
   "254.pdf"
  ],
  "invoiceFile": "254.pdf",
  "invoice": {
   "supplier": "Marine Bridge",
   "inn": "",
   "number": "32",
   "date": "16.01.2026",
   "net": 7600.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 7600.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "16.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 6700.0,
    "transport": "C7298734",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "32",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "C7298734"
     ],
     "amount": [
      "7 600",
      "7600"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 7600.0,
    "wrong": 6700.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc257",
  "fileNames": [
   "257.pdf"
  ],
  "invoiceFile": "257.pdf",
  "invoice": {
   "supplier": "Marine Bridge",
   "inn": "",
   "number": "35",
   "date": "16.01.2026",
   "net": 22200.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 22200.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 3,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "16.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 7400.0,
    "transport": "Q5932700",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "35",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "V0242377"
     ],
     "amount": [
      "7 400",
      "7400"
     ]
    }
   },
   {
    "date": "16.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 7400.0,
    "transport": "F6904672",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "35",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "F6904672"
     ],
     "amount": [
      "7 400",
      "7400"
     ]
    }
   },
   {
    "date": "16.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 7400.0,
    "transport": "Q5932700",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "35",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Q5932700"
     ],
     "amount": [
      "7 400",
      "7400"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "transport",
    "correct": "V0242377",
    "wrong": "Q5932700",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc263",
  "fileNames": [
   "263.pdf"
  ],
  "invoiceFile": "263.pdf",
  "invoice": {
   "supplier": "Marine Bridge",
   "inn": "",
   "number": "926",
   "date": "23.01.2026",
   "net": 1555.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1555.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 3,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "23.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 368.33,
    "transport": "V0242377",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "926",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "V0242377"
     ],
     "amount": [
      "368",
      "368"
     ]
    }
   },
   {
    "date": "23.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 150.0,
    "transport": "V0242377",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "926",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "V0242377"
     ],
     "amount": [
      "150",
      "150"
     ]
    }
   },
   {
    "date": "23.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 368.34,
    "transport": "F6904672",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "926",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "F6904672"
     ],
     "amount": [
      "368",
      "368"
     ]
    }
   },
   {
    "date": "23.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 150.0,
    "transport": "V0242377",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "926",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "F6904672"
     ],
     "amount": [
      "150",
      "150"
     ]
    }
   },
   {
    "date": "23.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 368.33,
    "transport": "Q5932700",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "926",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "Q5932700"
     ],
     "amount": [
      "368",
      "368"
     ]
    }
   },
   {
    "date": "23.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Marine Bridge",
    "currency": "USD",
    "amount": 150.0,
    "transport": "Q5932700",
    "payer": "Baraka Shipping and Logistics",
    "docNo": "926",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Q5932700"
     ],
     "amount": [
      "150",
      "150"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 3,
    "col": "transport",
    "correct": "F6904672",
    "wrong": "V0242377",
    "type": "неверная перевозка"
   }
  ]
 },
 {
  "key": "doc264",
  "fileNames": [
   "264.pdf"
  ],
  "invoiceFile": "264.pdf",
  "invoice": {
   "supplier": "Терра Логистика",
   "inn": "",
   "number": "0039527.1",
   "date": "24.11.2025",
   "net": 7671.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 7671.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Терра Логистика",
    "currency": "EUR",
    "amount": 7671.0,
    "transport": "F0782433",
    "payer": "Мередиан Импорт",
    "docNo": "0039527.1",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "F0782433"
     ],
     "amount": [
      "7 671",
      "7671"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc269",
  "fileNames": [
   "269.pdf"
  ],
  "invoiceFile": "269.pdf",
  "invoice": {
   "supplier": "Терра Логистика",
   "inn": "",
   "number": "0040069.2",
   "date": "24.11.2025",
   "net": 40900.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 40900.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "24.11.2025",
    "dt": "41",
    "kt": "60",
    "supplier": "Терра Логистика",
    "currency": "RUB",
    "amount": 4900.0,
    "transport": "D6516068",
    "payer": "Мередиан Импорт",
    "docNo": "0040069.2",
    "desc": "Терминальная обработка",
    "base": "",
    "find": {
     "transport": [
      "D6516068"
     ],
     "amount": [
      "40 900",
      "40900"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 40900.0,
    "wrong": 4900.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc271",
  "fileNames": [
   "271.pdf"
  ],
  "invoiceFile": "271.pdf",
  "invoice": {
   "supplier": "Терра Логистика",
   "inn": "",
   "number": "0040507.3",
   "date": "12.01.2026",
   "net": 124000.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 124000.0,
   "currency": "RUB"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "12.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Терра Логистика",
    "currency": "USD",
    "amount": 48000.0,
    "transport": "D1925093",
    "payer": "Мередиан Импорт",
    "docNo": "0040507.3",
    "desc": "Вывоз",
    "base": "",
    "find": {
     "transport": [
      "D1925093"
     ],
     "amount": [
      "48 000",
      "48000"
     ]
    }
   },
   {
    "date": "12.01.2026",
    "dt": "41",
    "kt": "60",
    "supplier": "Терра Логистика",
    "currency": "RUB",
    "amount": 76000.0,
    "transport": "D1925093",
    "payer": "Мередиан Импорт",
    "docNo": "0040507.3",
    "desc": "Простои",
    "base": "",
    "find": {
     "transport": [
      "D1925093"
     ],
     "amount": [
      "76 000",
      "76000"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "RUB",
    "wrong": "USD",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc276",
  "fileNames": [
   "276.pdf"
  ],
  "invoiceFile": "276.pdf",
  "invoice": {
   "supplier": "Al-Rihla Logistics",
   "inn": "",
   "number": "INV-013738",
   "date": "20.10.2022",
   "net": 13002.7,
   "vatRate": 0,
   "vat": 0.0,
   "total": 13002.7,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "20.10.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 12160.5,
    "transport": "Q5466785",
    "payer": "VELOCITY",
    "docNo": "INV-013738",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "Q5466785"
     ],
     "amount": [
      "12 160",
      "12160"
     ]
    }
   },
   {
    "date": "20.10.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 424.2,
    "transport": "Q5466785",
    "payer": "VELOCITY",
    "docNo": "INV-013738",
    "desc": "Терминальная обработка",
    "base": "",
    "find": {
     "transport": [
      "Q5466785"
     ],
     "amount": [
      "442",
      "442"
     ]
    }
   },
   {
    "date": "20.10.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 400.0,
    "transport": "Q5466785",
    "payer": "VELOCITY",
    "docNo": "INV-013738",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "Q5466785"
     ],
     "amount": [
      "400",
      "400"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 1,
    "col": "amount",
    "correct": 442.2,
    "wrong": 424.2,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc281",
  "fileNames": [
   "281.pdf"
  ],
  "invoiceFile": "281.pdf",
  "invoice": {
   "supplier": "Al-Rihla Logistics",
   "inn": "",
   "number": "INV-014072",
   "date": "01.11.2022",
   "net": 10015.9,
   "vatRate": 0,
   "vat": 0.0,
   "total": 10015.9,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "01.11.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "EUR",
    "amount": 9278.5,
    "transport": "O2456753",
    "payer": "VELOCITY",
    "docNo": "INV-014072",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "O2456753"
     ],
     "amount": [
      "9 278",
      "9278"
     ]
    }
   },
   {
    "date": "01.11.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 337.4,
    "transport": "O2456753",
    "payer": "VELOCITY",
    "docNo": "INV-014072",
    "desc": "Терминальная обработка",
    "base": "",
    "find": {
     "transport": [
      "O2456753"
     ],
     "amount": [
      "337",
      "337"
     ]
    }
   },
   {
    "date": "01.11.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Al-Rihla Logistics",
    "currency": "USD",
    "amount": 400.0,
    "transport": "O2456753",
    "payer": "VELOCITY",
    "docNo": "INV-014072",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "O2456753"
     ],
     "amount": [
      "400",
      "400"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc285",
  "fileNames": [
   "285.pdf"
  ],
  "invoiceFile": "285.pdf",
  "invoice": {
   "supplier": "Shenzhen Hangchen International Logistics",
   "inn": "",
   "number": "50",
   "date": "26.09.2022",
   "net": 2730.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 2730.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "26.09.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Shenzhen Hangchen International Logistics",
    "currency": "USD",
    "amount": 7230.0,
    "transport": "D5128866",
    "payer": "Optimum",
    "docNo": "50",
    "desc": "Экспедиторские услуги",
    "base": "",
    "find": {
     "transport": [
      "D5128866"
     ],
     "amount": [
      "2 730",
      "2730"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 2730.0,
    "wrong": 7230.0,
    "type": "цифры местами"
   }
  ]
 },
 {
  "key": "doc290",
  "fileNames": [
   "290.pdf"
  ],
  "invoiceFile": "290.pdf",
  "invoice": {
   "supplier": "Shenzhen Hangchen International Logistics",
   "inn": "",
   "number": "57",
   "date": "29.09.2022",
   "net": 287.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 287.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "29.09.2022",
    "dt": "41",
    "kt": "60",
    "supplier": "Shenzhen Hangchen International Logistics",
    "currency": "EUR",
    "amount": 287.0,
    "transport": "L3796379",
    "payer": "Optimum",
    "docNo": "57",
    "desc": "Дополнительные услуги",
    "base": "",
    "find": {
     "transport": [
      "L3796379"
     ],
     "amount": [
      "287",
      "287"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "currency",
    "correct": "USD",
    "wrong": "EUR",
    "type": "неверная валюта"
   }
  ]
 },
 {
  "key": "doc294",
  "fileNames": [
   "294.pdf"
  ],
  "invoiceFile": "294.pdf",
  "invoice": {
   "supplier": "Новый Путь",
   "inn": "",
   "number": "05-1223",
   "date": "23.12.2019",
   "net": 1440.0,
   "vatRate": 0,
   "vat": 0.0,
   "total": 1440.0,
   "currency": "USD"
  },
  "objectLabel": "перевозка",
  "objects": 1,
  "accuracy": 98.0,
  "seconds": 3.0,
  "lowConfidence": [],
  "rows": [
   {
    "date": "23.12.2019",
    "dt": "41",
    "kt": "60",
    "supplier": "Новый Путь",
    "currency": "USD",
    "amount": 4140.0,
    "transport": "G0711616",
    "payer": "Возим все",
    "docNo": "05-1223",
    "desc": "Фрахт",
    "base": "",
    "find": {
     "transport": [
      "G0711616"
     ],
     "amount": [
      "1 440",
      "1440"
     ]
    }
   }
  ],
  "_errors": [
   {
    "i": 0,
    "col": "amount",
    "correct": 1440.0,
    "wrong": 4140.0,
    "type": "цифры местами"
   }
  ]
 }
];
