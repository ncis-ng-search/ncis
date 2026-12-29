// Mock Database Records
const policyDatabase = {
    "FGG430XB": {
        name: "JOSEPH OMEJE",
        plate: "FGG430XB",
        policyNo: "CV260825006",
        make: "Mercedes-Benz",
        model: "914",
        chassis: "674022151109423",
        type: "Commercial",
        issueDate: "2026-08-25",
        expiryDate: "2027-08-25"
    },
    "ACA226ZL": {
        name: "PASTOR MIKE OGWUCHE",
        plate: "ACA226ZL",
        policyNo: "CV260825005",
        make: "Mitsubishi",
        model: "L300",
        chassis: "JMBP15VHLZLD04835",
        type: "Commercial",
        issueDate: "2026-08-25",
        expiryDate: "2027-08-25"
     },
    "RUM48XB": {
        name: "OBISON OGONNA KELECHI",
        plate: "RUM48XB",
        policyNo: "CV260825006",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25009308",
        type: "Commercial",
        issueDate: "2026-09-01",
        expiryDate: "2027-09-01"
     },
    "ABN332SZ": {
        name: "PASTOR MRS AMAKA KELECHI",
        plate: "ABN332SZ",
        policyNo: "CV260825006",
        make: "Toyota",
        model: "Highlander",
        chassis: "JTEGF21A710005810",
        type: "Private",
        issueDate: "2026-09-05",
        expiryDate: "2027-09-05"
     },
    "WER992YD": {
        name: "ISAAC WONOR",
        plate: "WER992YD",
        policyNo: "CV260903020",
        make: "Nissan",
        model: "Caravan",
        chassis: "QE25030807",
        type: "Commercial",
        issueDate: "2026-09-05",
        expiryDate: "2027-09-05"
     },
    "EBM940XA": {
        name: "EDU EZEUGO MOTORS",
        plate: "EBM940XA",
        policyNo: "CV260900230",
        make: "Daihatsu",
        model: "Mini Bus",
        chassis: "S200V0075327",
        type: "Commercial",
        issueDate: "2026-09-18",
        expiryDate: "2027-09-18"
     },
    "ABN325SZ": {
        name: "ANIEROBI TOCHUKWU",
        plate: "ABN325SZ",
        policyNo: "CV260825006",
        make: "Toyota",
        model: "Sienna",
        chassis: "5TDZA23C85S345738",
        type: "Private",
        issueDate: "2026-09-21",
        expiryDate: "2027-09-21"
     },
    "WER998YD": {
        name: "ISAAC WONOR",
        plate: "WER998YD",
        policyNo: "CV260903111",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25079685",
        type: "Commercial",
        issueDate: "2026-09-25",
        expiryDate: "2027-09-25"
     },
    "JJT686ZG": {
        name: "IKENNA SOLOMON",
        plate: "JJT686ZG",
        policyNo: "CV260903111",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25802185",
        type: "Commercial",
        issueDate: "2026-09-16",
        expiryDate: "2027-09-16"
     },
    "NWA322XB": {
        name: "CHIMAOBI ONYEMA",
        plate: "NWA322XB",
        policyNo: "CV260900230",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S211P0004034",
        type: "Commercial",
        issueDate: "2026-09-30",
        expiryDate: "2027-09-30"
     },
    "LSR70XN": {
        name: "MR ODIONU JOHNSON",
        plate: "LSR70XN",
        policyNo: "CV260911230",
        make: "Mitsubishi",
        model: "L300",
        chassis: "JMBLZP03VKA102678",
        type: "Commercial",
        issueDate: "2026-09-30",
        expiryDate: "2027-09-30"
     },
    "FGG989HC": {
        name: "EVANGELIST OFFOR PECULIAR",
        plate: "FGG989HC",
        policyNo: "CV260825006",
        make: "Toyota",
        model: "Corolla",
        chassis: "2T1BR12E42C534558",
        type: "Private",
        issueDate: "2026-09-25",
        expiryDate: "2027-09-25"
     },
    "RLU228ZV": {
        name: "UPLA PAUL TIGISHOR",
        plate: "RLU228ZV",
        policyNo: "CV260911230",
        make: "Daihatsu",
        model: "Mini Bus",
        chassis: "S220G0048550",
        type: "Commercial",
        issueDate: "2026-09-30",
        expiryDate: "2027-09-30"
     },
    "ABJ510TQ": {
        name: "ONYEISHI PATRICK CHINWEIKE",
        plate: "ABJ510TQ",
        policyNo: "CV260825006",
        make: "Toyota",
        model: "Sienna",
        chassis: "4T3ZF13C92U428620",
        type: "Private",
        issueDate: "2026-09-30",
        expiryDate: "2027-09-30"
     },
    "EBM408XA": {
        name: "OLLOM GODWIN",
        plate: "EBM408XA",
        policyNo: "CV260911231",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S200V00115364",
        type: "Commercial",
        issueDate: "2026-09-30",
        expiryDate: "2027-09-30"
     },
    "RSH950HX": {
        name: "EZEMA CHINEDU",
        plate: "RSH950HX",
        policyNo: "CV260825006",
        make: "Lexus",
        model: "RX 300",
        chassis: "JTJHF10U110219655",
        type: "Private",
        issueDate: "2026-10-05",
        expiryDate: "2027-10-05"
     },
    "FKJ309XW": {
        name: "MR JEHHY NIGERIA LTD OKAM",
        plate: "FKJ309XW",
        policyNo: "CV260911231",
        make: "Mitsubishi",
        model: "L300",
        chassis: "JMBZP01VLA993412",
        type: "Commercial",
        issueDate: "2026-10-05",
        expiryDate: "2027-10-05"
     },
    "FKJ854DU": {
        name: "MR OBIJACKSON HOSPITAL LIMITED",
        plate: "FKJ854DU",
        policyNo: "CV260365422",
        make: "Toyota",
        model: "Coaster",
        chassis: "JTGFK518104023398",
        type: "Commercial",
        issueDate: "2026-10-08",
        expiryDate: "2027-10-08"
     },
    "WER994YD": {
        name: "ISAAC WONOR",
        plate: "WER994YD",
        policyNo: "CV260808012",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25079029",
        type: "Commercial",
        issueDate: "2026-10-17",
        expiryDate: "2027-10-17"
     },
    "FGG681LM": {
        name: "CHUKWUDOZIE CLETUS",
        plate: "FGG681LM",
        policyNo: "CV260825006",
        make: "Toyota",
        model: "Highlander",
        chassis: "5TDDK3EH4AS018530",
        type: "Private",
        issueDate: "2026-10-20",
        expiryDate: "2027-10-20"
     },
    "NSH962FF": {
        name: "NGOZI JENNIFER CHUKWUDOZIE",
        plate: "NSH962FF",
        policyNo: "CV260623511",
        make: "Kia",
        model: "Soul",
        chassis: "KNAJT811BB7342806",
        type: "Private",
        issueDate: "2026-10-20",
        expiryDate: "2027-10-20"
     },
    "JJT260SA": {
        name: "Okpetta Charles",
        plate: "JJT260SA",
        policyNo: "CV260623511",
        make: "Lexus",
        model: "E300",
        chassis: "JTHBF30G200074685",
        type: "Private",
        issueDate: "2026-10-19",
        expiryDate: "2027-10-19"
     },
    "JJT195CQ": {
        name: "BASIL IKENNA",
        plate: "JJT195CQ",
        policyNo: "CV260365422",
        make: "Mitsubishi",
        model: "L300",
        chassis: "022299QQQQ",
        type: "Commercial",
        issueDate: "2026-10-20",
        expiryDate: "2027-10-20"
     },
    "NEN15NZ": {
        name: "NWACHUKWU UGOCHUKWU",
        plate: "NEN15NZ",
        policyNo: "CV260365422",
        make: "Toyota",
        model: "Nadia",
        chassis: "5XN100039553",
        type: "Private",
        issueDate: "2026-10-23",
        expiryDate: "2027-10-23"
     },
    "NNE675TF": {
        name: "MR ASIKA CHIKWADO",
        plate: "NNE675TF",
        policyNo: "CV260365422",
        make: "Mitsubishi",
        model: "Delica",
        chassis: "20010303",
        type: "Private",
        issueDate: "2026-10-23",
        expiryDate: "2027-10-23"
     },
    "JJT218AL": {
        name: "IGNATUS AJIDE",
        plate: "JJT218AL",
        policyNo: "CV260365422",
        make: "Honda",
        model: "HRV",
        chassis: "JHMGH3750YS201680",
        type: "Private",
        issueDate: "2026-10-23",
        expiryDate: "2027-10-23"
     },
    "HAL88AG": {
        name: "EDWIN ILOH",
        plate: "HAL88AG",
        policyNo: "CV260365300",
        make: "Mercedez-Benz",
        model: "V-Class",
        chassis: "WDB6114181P111305",
        type: "Private",
        issueDate: "2026-10-28",
        expiryDate: "2027-10-28"
     },
    "GDD35MU": {
        name: "CHIKA NWAKPA",
        plate: "GDD35MU",
        policyNo: "CV260365300",
        make: "Toyota",
        model: "Corolla",
        chassis: "2T1BR30E68C876939",
        type: "Private",
        issueDate: "2026-11-10",
        expiryDate: "2027-11-10"
     },
    "GGE788FD": {
        name: "OKORO IFEANYI EMMANUEL",
        plate: "GGE788FD",
        policyNo: "CV260365300",
        make: "Toyota",
        model: "Sienna",
        chassis: "5TDZA23C46S438516",
        type: "Private",
        issueDate: "2026-11-10",
        expiryDate: "2027-11-10"
     },
    "KGE99RE": {
        name: "MR UCHE IKEMEFUNA",
        plate: "KGE99RE",
        policyNo: "CV260365300",
        make: "Mitsubishi",
        model: "L300",
        chassis: "JMBLZP03WKA101742",
        type: "Private",
        issueDate: "2026-11-04",
        expiryDate: "2027-11-04"
     },
    "NZM344XA": {
        name: "SUNDAY CHRISTOPHER",
        plate: "NZM344XA",
        policyNo: "CV260365300",
        make: "Mitsubishi",
        model: "L300",
        chassis: "VPE25035729",
        type: "Private",
        issueDate: "2026-11-04",
        expiryDate: "2027-11-04"
     },
    "EM55LSR": {
        name: "OKEKE CHIDI BEN",
        plate: "EM55LSR",
        policyNo: "CV260365300",
        make: "Toyota",
        model: "Camry",
        chassis: "4T1BG22K61U804775",
        type: "Private",
        issueDate: "2026-11-10",
        expiryDate: "2027-11-10"
     },
    "FGG958LL": {
        name: "MMADU EKWE UCHENNA",
        plate: "FGG958LL",
        policyNo: "CV260365300",
        make: "Mitsubishi",
        model: "L300",
        chassis: "JMBLZP03WVA701656",
        type: "Private",
        issueDate: "2026-11-10",
        expiryDate: "2027-11-10"
     },
    "TTK617XA": {
        name: "ISAAC WONOR",
        plate: "TTK617XA",
        policyNo: "CV260365111",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25111401",
        type: "Commercial",
        issueDate: "2026-11-14",
        expiryDate: "2027-11-14"
     },
    "GUA311XA": {
        name: "ISAAC WONOR",
        plate: "GUA311XA",
        policyNo: "CV260365122",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25114807",
        type: "Commercial",
        issueDate: "2026-12-14",
        expiryDate: "2027-12-14"
     },
    "JRV219EA": {
        name: "MR ERIC ANYAJI",
        plate: "JRV219EA",
        policyNo: "CV260365122",
        make: "Mitsubishi",
        model: "L300",
        chassis: "JMBLNP03WRA500275",
        type: "Private",
        issueDate: "2026-11-16",
        expiryDate: "2027-11-16"
     },
    "NSK228AA": {
        name: "ALIEZE CHIMAOBI",
        plate: "NSK228AA",
        policyNo: "CV260365122",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S321V0296138",
        type: "Commercial",
        issueDate: "2026-11-18",
        expiryDate: "2027-11-18"
      },
    "RLU595AL": {
        name: "IKE NDUBUISI LAWRENCE",
        plate: "RLU595AL",
        policyNo: "CV260365751",
        make: "Toyota",
        model: "Camry",
        chassis: "4T1BE32K92U082306",
        type: "Private",
        issueDate: "2026-11-16",
        expiryDate: "2027-11-16"
      },
    "AWK954KE": {
        name: "UCHENNA INNOCENT AHANOTU",
        plate: "AWK954KE",
        policyNo: "CV260363131",
        make: "Honda",
        model: "CRV",
        chassis: "JHLRD1740WC013233",
        type: "Private",
        issueDate: "2026-11-24",
        expiryDate: "2027-11-24"
      },
    "JJT863TQ": {
        name: "UGWU LOUIS",
        plate: "JJT863TQ",
        policyNo: "CV260322146",
        make: "Mitsubishi",
        model: "L300",
        chassis: "JMBLZP03WLA104926",
        type: "Private",
        issueDate: "2026-11-25",
        expiryDate: "2027-11-25"
       },
    "YE476ENU": {
        name: "NWORIE EMMANUEL OBINNA",
        plate: "YE476ENU",
        policyNo: "CV260322146",
        make: "Hyundai",
        model: "Bus",
        chassis: "KMJED3737FPSU221452",
        type: "Commercial",
        issueDate: "2026-11-30",
        expiryDate: "2027-11-30"
      },
    "KED907AA": {
        name: "OGUBUIKE INNOCENT",
        plate: "KED907AA",
        policyNo: "CV260322146",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S321M0001875",
        type: "Private",
        issueDate: "2026-12-02",
        expiryDate: "2027-12-02"
        },
    "FKJ596HF": {
        name: "OBASI CHISOM ONYINYE",
        plate: "FKJ596HF",
        policyNo: "CV260322146",
        make: "Toyota",
        model: "Corolla",
        chassis: "2T1BR30E48C861372",
        type: "Private",
        issueDate: "2026-12-02",
        expiryDate: "2027-12-02"
      },
    "KTU770FX": {
        name: "UCHE ANTHONY IFUNANYA",
        plate: "KTU770FX",
        policyNo: "CV260322146",
        make: "Toyota",
        model: "Corolla",
        chassis: "2TIBR32E44C814379",
        type: "Private",
        issueDate: "2026-12-02",
        expiryDate: "2027-12-02"
      },
    "AWK524TH": {
        name: "ANEKE AKACHUKWU ELIJAH",
        plate: "AWK524TH",
        policyNo: "CV260322146",
        make: "Toyota",
        model: "Camry",
        chassis: "4T1BE32K16U129100",
        type: "Private",
        issueDate: "2026-12-01",
        expiryDate: "2027-12-01"
      },
    "KUJ846BT": {
        name: "OKEZIE EMEKA PHILIP",
        plate: "KUJ846BT",
        policyNo: "CV260322146",
        make: "Lexus",
        model: "RX330",
        chassis: "2T2GA31U04C011988",
        type: "Private",
        issueDate: "2026-12-01",
        expiryDate: "2027-12-01"
      },
    "BWR856PZ": {
        name: "OBINNA CYRIL EZIKE",
        plate: "BWR856PZ",
        policyNo: "CV260322146",
        make: "Toyota",
        model: "Sienna",
        chassis: "4T3ZF13COYU242117",
        type: "Private",
        issueDate: "2026-12-04",
        expiryDate: "2027-12-04"
      },
    "ENU903YJ": {
        name: "OGBOZOR HYGINUS IFEANYI",
        plate: "ENU903YJ",
        policyNo: "CV260365122",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S200P0096168",
        type: "Commercial",
        issueDate: "2026-12-07",
        expiryDate: "2027-12-07"
        },
    "ASB655XB": {
        name: "AGU CHIMEZIE WISDOM",
        plate: "ASB655XB",
        policyNo: "CV260365122",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S321V0136780",
        type: "Commercial",
        issueDate: "2026-12-08",
        expiryDate: "2027-12-08"
      },
    "NKK782XA": {
        name: "MR SUNDAY CHUKWUDI OBIORA",
        plate: "NKK782XA",
        policyNo: "CV260365122",
        make: "Mitsubishi",
        model: "L300",
        chassis: "26034048",
        type: "Commercial",
        issueDate: "2026-12-08",
        expiryDate: "2027-12-08"
      },
    "ENU498YT": {
        name: "MR IKECHUKWU MABU",
        plate: "ENU498YT",
        policyNo: "CV260365122",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25034978",
        type: "Commercial",
        issueDate: "2026-12-08",
        expiryDate: "2027-12-08"
      },
    "KWL873BF": {
        name: "MR CHIDOZIE OKAFOR",
        plate: "KWL873BF",
        policyNo: "CV260365122",
        make: "Lexus",
        model: "RS 330",
        chassis: "JTHBA30G945032019",
        type: "Private",
        issueDate: "2026-12-08",
        expiryDate: "2027-12-08"
      },
    "AWK518ZJ": {
        name: "HENRY CHINEDU IJEOMA",
        plate: "AWK518ZJ",
        policyNo: "CV260365122",
        make: "Mitsubbishi",
        model: "L300",
        chassis: "JMBLZP03VPA500359",
        type: "Commercial",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "ENU264XZ": {
        name: "CATHERINE UKAMAKA ONYEKWUM",
        plate: "ENU264XZ",
        policyNo: "CV260365122",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S210P0130361",
        type: "Commercial",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "JJT124XC": {
        name: "LAWRENCE UCHENNA PRINCEWILL",
        plate: "JJT124XC",
        policyNo: "CV260364131",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S210P0016887",
        type: "Commercial",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "GDD597XB": {
        name: "IKWUEGBU SUNDAY CHINECHEREM",
        plate: "GDD597XB",
        policyNo: "CV260364131",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S330V0037225",
        type: "Commercial",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "LSD308HV": {
        name: "IKWUEGBU SUNDAY CHINECHEREM",
        plate: "LSD308HV",
        policyNo: "CV260364131",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "4T1BE46KX9U396000",
        type: "Private",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "FGG426XE": {
        name: "UGWUOZOR SAMSON AMOBI",
        plate: "FGG426XE",
        policyNo: "CV260364131",
        make: "Toyota",
        model: "Dyna",
        chassis: "UT938010910",
        type: "Commercial",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "FGG511ZV": {
        name: "ORJI ONYEKA SUNNY",
        plate: "FGG511ZV",
        policyNo: "CV260364131",
        make: "Toyota",
        model: "Dyna",
        chassis: "MKB55A8502235",
        type: "Commercial",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "ENU102AZ": {
        name: "EZIEKE K UGOCHUKWU",
        plate: "ENU102AZ",
        policyNo: "CV260322146",
        make: "Toyota",
        model: "Corolla",
        chassis: "ZE15117326",
        type: "Private",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "UWN742AU": {
        name: "OKAFOR EJIKEME LINUS CHIDOZIE",
        plate: "UWN742AU",
        policyNo: "CV260312412",
        make: "Honda",
        model: "CR-V",
        chassis: "JHLRD2842WC000199",
        type: "Private",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "ACA984ZW": {
        name: "MR EJIKE OKWUDILI LEONARD",
        plate: "UWN742AU",
        policyNo: "CV260312412",
        make: "Daihatsu",
        model: "Hijet",
        chassis: "S330V0044982",
        type: "Commercial",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "KED901AA": {
        name: "F & P CONCEPT ENTERPRISES",
        plate: "KED901AA",
        policyNo: "CV260322146",
        make: "Toyota",
        model: "Corolla",
        chassis: "1NXBR32E66Z622012",
        type: "Private",
        issueDate: "2026-12-11",
        expiryDate: "2027-12-11"
      },
    "TTK716XA": {
        name: "ISAAC WONOR",
        plate: "TTK716XA",
        policyNo: "CV260364131",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25111485",
        type: "Commercial",
        issueDate: "2026-12-14",
        expiryDate: "2027-12-14"
      },
    "TTK314XA": {
        name: "ISAAC WONOR",
        plate: "TTK314XA",
        policyNo: "CV260246123",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25078652",
        type: "Commercial",
        issueDate: "2026-12-14",
        expiryDate: "2027-12-14"
      },
    "AGU726ZW": {
        name: "IFEANYI CLEMENT OBINKA",
        plate: "AGU726ZW",
        policyNo: "CV260246123",
        make: "Nissan",
        model: "Caravan",
        chassis: "VPE25003145",
        type: "Commercial",
        issueDate: "2026-12-17",
        expiryDate: "2027-12-17"
      },
    "KTU506AC": {
        name: "MR NONSO KELVIN OTUBELU",
        plate: "KTU506AC",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Camry",
        chassis: "4T1BG22K61U045674",
        type: "Private",
        issueDate: "2026-12-17",
        expiryDate: "2027-12-17"
      },
    "AT940NSH": {
        name: "SUPOL SATURDAY E. ESENE",
        plate: "AT940NSH",
        policyNo: "CV260312412",
        make: "Mercedez-Benz",
        model: "230",
        chassis: "WDB1240231A646392",
        type: "Private",
        issueDate: "2026-12-17",
        expiryDate: "2027-12-17" 
      },
    "AAH796RM": {
        name: "MR NNADOZIE DAMIAN",
        plate: "AAH796RM",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Sienna",
        chassis: "4T3ZF13C0WU028435",
        type: "Private",
        issueDate: "2026-12-17",
        expiryDate: "2027-12-17"
      },
    "UMG766AG": {
        name: "IRUKA IBE",
        plate: "UMG766AG",
        policyNo: "CV260312412",
        make: "Honda",
        model: "CR-V",
        chassis: "JHLRD1856WC812950",
        type: "Private",
        issueDate: "2026-12-21",
        expiryDate: "2027-12-21"
      },
    "GDD38MU": {
        name: "OKWARAEKE CHINWEOKWU",
        plate: "GDD38MU",
        policyNo: "CV260312412",
        make: "Lexus",
        model: "RX 300",
        chassis: "JT6HF10U1Y0162815",
        type: "Private",
        issueDate: "2026-12-21",
        expiryDate: "2027-12-21"
      },
    "UKP562MP": {
        name: "MR PAUL UMEH",
        plate: "UKP562MP",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Sienna",
        chassis: "4T3ZF13CX1U372993",
        type: "Private",
        issueDate: "2026-12-23",
        expiryDate: "2027-12-23"
      },
    "KED432AE": {
        name: "JOSEPH MBAMAONYEUKWU",
        plate: "KED432AE",
        policyNo: "CV260312412",
        make: "Mitsubishi",
        model: "L300",
        chassis: "JMBJZP15VSA001748",
        type: "Commercial",
        issueDate: "2026-12-23",
        expiryDate: "2027-12-23"
      },
    "UWN245AE": {
        name: "ONYENATURUCHI ALEX ONUIGBO",
        plate: "UWN245AE",
        policyNo: "CV260312412",
        make: "Honda",
        model: "CR-V",
        chassis: "JHLRD1840WC237182",
        type: "Private",
        issueDate: "2026-12-23",
        expiryDate: "2027-12-23"
      },
    "FGG197YG": {
        name: "EGBUZOBI GODWIN CHUKWUKA",
        plate: "FGG197YG",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Hiace",
        chassis: "RZB001240072",
        type: "Commercial",
        issueDate: "2026-12-23",
        expiryDate: "2027-12-23"
      },
    "FST581JS": {
        name: "EZEANYANWU NDUKA HENRY",
        plate: "FST581JS",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Rav4",
        chassis: "JTMBD33V466024268",
        type: "Private",
        issueDate: "2026-12-23",
        expiryDate: "2027-12-23"
      },
    "BEN100NC": {
        name: "SAMUEL EHIKHEBOLO",
        plate: "BEN100NC",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Sienna",
        chassis: "4T3ZF19C11U327240",
        type: "Private",
        issueDate: "2026-12-23",
        expiryDate: "2027-12-23"
      },
    "AAH913AE": {
        name: "NNAMDI OKORO",
        plate: "AAH913AE",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Camry",
        chassis: "4T1BE46K37U079012",
        type: "Private",
        issueDate: "2026-12-23",
        expiryDate: "2027-12-23"
      },
    "NKK164AA": {
        name: "AMUH ONYEMAOBI S.",
        plate: "NKK164AA",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Camry",
        chassis: "4T1BG22K1YU684233",
        type: "Private",
        issueDate: "2026-12-23",
        expiryDate: "2027-12-23"
      },
    "KED817AA": {
        name: "AGU MALACHY OKWY",
        plate: "KED817AA",
        policyNo: "CV260312412",
        make: "Toyota",
        model: "Corolla",
        chassis: "2T1BR32E33G160120",
        type: "Private",
        issueDate: "2026-12-28",
        expiryDate: "2027-12-28"


        
    }
};

function verifyPolicy() {
    const inputField = document.getElementById("plateInput");
    const searchKey = inputField.value.trim().toUpperCase().replace(/\s+/g, '');

    const emptyState = document.getElementById("emptyState");
    const resultState = document.getElementById("resultState");

    if (!searchKey) {
        alert("Please enter a valid plate number.");
        return;
    }

    // Lookup record
    const record = policyDatabase[searchKey];

    if (record) {
        // Populate DOM elements
        document.getElementById("resPlateHeader").innerText = record.plate;
        document.getElementById("resName").innerText = record.name;
        document.getElementById("resPlate").innerText = record.plate;
        document.getElementById("resPolicy").innerText = record.policyNo;
        document.getElementById("resMake").innerText = record.make;
        document.getElementById("resModel").innerText = record.model;
        document.getElementById("resChassis").innerText = record.chassis;
        document.getElementById("resType").innerText = record.type;
        document.getElementById("resIssue").innerText = record.issueDate;
        document.getElementById("resExpiry").innerText = record.expiryDate;

        // Hide empty placeholder & reveal results
        emptyState.style.display = "none";
        resultState.style.display = "block";
    } else {
        alert("No policy record found for plate: " + inputField.value);
        emptyState.style.display = "block";
        resultState.style.display = "none";
    }
}
