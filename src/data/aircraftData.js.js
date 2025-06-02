
  const aircraftMilitary = {
  "fighters": [
    {
      "id": 1,
      "name": "F-22 RAPTOR",
      "subtitle": "STEALTH MULTIROLE FIGHTER",
      "overview": {
        "type": "Stealth Multirole Fighter",
        "manufacturer": "Lockheed Martin",
        "firstFlight": "September 7, 1997",
        "role": "Air superiority, ground strike, intelligence, and surveillance"
      },
      "tags": ["STEALTH", "5TH GEN", "SUPERCRUISE"],
      "image": require('../../assets/aircraft/f-22_raptor.png'),
      "Specifications": {
        "TopSpeed": 2410,
        "Range": 2960,
        "Engines": "2 × Pratt & Whitney F119-PW-100 turbofans",
        "Service Ceiling": 20000,
        "Crew": 1
      }
    },
    {
      "id": 2,
      "name": "F-35 LIGHTNING II",
      "subtitle": "JOINT STRIKE FIGHTER",
      "overview": {
        "type": "Multirole Stealth Fighter",
        "manufacturer": "Lockheed Martin",
        "firstFlight": "December 15, 2006",
        "role": "Air-to-air combat, air-to-ground strike, electronic warfare"
      },
      "tags": ["STEALTH", "5TH GEN", "VTOL"],
      "image": require('../../assets/aircraft/f35_lightning.png'),
      "Specifications": {
        "TopSpeed": 1930,
        "Range": 2200,
        "Engines": "1 × Pratt & Whitney F135-PW-100 turbofan",
        "Service Ceiling": 15000,
        "Crew": 1
      }
    },
    {
      "id": 3,
      "name": "EUROFIGHTER TYPHOON",
      "subtitle": "TWIN-ENGINE CANARD FIGHTER",
      "overview": {
        "type": "Twin-Engine Multirole Fighter",
        "manufacturer": "Eurofighter Consortium",
        "firstFlight": "March 27, 1994",
        "role": "Air superiority, ground attack, reconnaissance"
      },
      "tags": ["CANARD", "4TH GEN", "SUPERCRUISE"],
      "image": require('../../assets/aircraft/eurofighter_typhoon.png'),
      "Specifications": {
        "TopSpeed": 2495,
        "Range": 2900,
        "Engines": "2 × Eurojet EJ200 turbofans",
        "Service Ceiling": 16760,
        "Crew": 1
      }
    },
  ],
      "bombers": [
    {
      "id": 4,
      "name": "B-2 SPIRIT",
      "subtitle": "STEALTH STRATEGIC BOMBER",
      "overview": {
        "type": "Heavy Strategic Bomber",
        "manufacturer": "Northrop Grumman",
        "firstFlight": "July 17, 1989",
        "role": "Long-range precision strike, nuclear deterrent"
      },
      "tags": ["STEALTH", "BOMBER", "FLYING WING"],
      "image": require('../../assets/aircraft/b2_spirit.png'),
      "Specifications": {
        "TopSpeed": 1010,
        "Range": 11100,
        "Engines": "4 × General Electric F118-GE-100 turbofans",
        "Service Ceiling": 15240,
        "Crew": 2
      }
    },
    {
      "id": 5,
      "name": "B-52 STRATOFORTRESS",
      "subtitle": "STRATEGIC HEAVY BOMBER",
      "overview": {
        "type": "Long-Range Heavy Bomber",
        "manufacturer": "Boeing",
        "firstFlight": "April 15, 1952",
        "role": "Strategic bombing, close air support, maritime operations"
      },
      "tags": ["CLASSIC", "HEAVY", "ENDURANCE"],
      "image": require('../../assets/aircraft/b52_stratofortress.png'),
      "Specifications": {
        "TopSpeed": 1050,
        "Range": 14160,
        "Engines": "8 × Pratt & Whitney TF33-P-3/103 turbofans",
        "Service Ceiling": 15240,
        "Crew": 5
      }
    },
    {
      "id": 6,
      "name": "B-1B LANCER",
      "subtitle": "SUPERSONIC STRATEGIC BOMBER",
      "overview": {
        "type": "Variable-Sweep Wing Bomber",
        "manufacturer": "Rockwell International",
        "firstFlight": "December 23, 1974",
        "role": "Long-range conventional bombing, close air support"
      },
      "tags": ["SUPERSONIC", "SWING-WING", "HEAVY"],
      "image": require('../../assets/aircraft/b1b_lancer.png'),
      "Specifications": {
        "TopSpeed": 1470,
        "Range": 12000,
        "Engines": "4 × General Electric F101-GE-102 turbofans",
        "Service Ceiling": 18290,
        "Crew": 4
      }
    },
  ],
    "transport": [
    {
      "id": 11,
      "name": "C-130 HERCULES",
      "subtitle": "TACTICAL AIRLIFTER",
      "overview": {
        "type": "Four-Engine Turboprop Transport",
        "manufacturer": "Lockheed Martin",
        "firstFlight": "August 23, 1954",
        "role": "Tactical airlift, humanitarian missions, special operations"
      },
      "tags": ["TRANSPORT", "TACTICAL", "VERSATILE"],
      "image": require('../../assets/aircraft/c130_hercules.png'),
      "Specifications": {
        "TopSpeed": 670,
        "Range": 3800,
        "Engines": "4 × Allison T56-A-15 turboprops",
        "Service Ceiling": 10060,
        "Crew": 5
      }
    },
    {
      "id": 12,
      "name": "C-17 GLOBEMASTER III",
      "subtitle": "STRATEGIC AIRLIFTER",
      "overview": {
        "type": "Large Military Transport Aircraft",
        "manufacturer": "McDonnell Douglas/Boeing",
        "firstFlight": "September 15, 1991",
        "role": "Strategic airlift, tactical airlift, medical evacuation"
      },
      "tags": ["HEAVY-LIFT", "STRATEGIC", "GLOBAL"],
      "image": require('../../assets/aircraft/c17_globemaster.png'),
      "Specifications": {
        "TopSpeed": 830,
        "Range": 4440,
        "Engines": "4 × Pratt & Whitney F117-PW-100 turbofans",
        "Service Ceiling": 13700,
        "Crew": 3
      }
    },
    {
      "id": 13,
      "name": "A-10 THUNDERBOLT II",
      "subtitle": "CLOSE AIR SUPPORT AIRCRAFT",
      "overview": {
        "type": "Twin-Engine Attack Aircraft",
        "manufacturer": "Fairchild Republic",
        "firstFlight": "May 10, 1972",
        "role": "Close air support, ground attack, forward air control"
      },
      "tags": ["TANK-KILLER", "ARMORED", "RUGGED"],
      "image": require('../../assets/aircraft/a10_thunderbolt.png'),
      "Specifications": {
        "TopSpeed": 706,
        "Range": 1287,
        "Engines": "2 × General Electric TF34-GE-100 turbofans",
        "Service Ceiling": 13700,
        "Crew": 1
      }
    }
  ]
  }

const aircraftCommercial = {
  "boeing": [
      {
      "id": 1,
      "name": "BOEING 737-800",
      "subtitle": "NARROW-BODY AIRLINER",
      "overview": {
        "type": "Short to Medium-Range Airliner",
        "manufacturer": "Boeing",
        "firstFlight": "July 31, 1996",
        "role": "Passenger transport, cargo operations"
      },
      "tags": ["COMMERCIAL", "TWIN-ENGINE", "WORKHORSE"],
      "image": require('../../assets/aircraft/boeing_737.png'),
      "Specifications": {
        "TopSpeed": 850,
        "Range": 5430,
        "Engines": "2 × CFM56-7B turbofans",
        "Service Ceiling": 12500,
        "Crew": 2
      }
    },
      {
      "id": 2,
      "name": "AIRBUS A320",
      "subtitle": "NARROW-BODY AIRLINER",
      "overview": {
        "type": "Short to Medium-Range Airliner",
        "manufacturer": "Airbus",
        "firstFlight": "February 22, 1987",
        "role": "Passenger transport, regional operations"
      },
      "tags": ["COMMERCIAL", "FLY-BY-WIRE", "EFFICIENT"],
      "image": require('../../assets/aircraft/airbus_a320.png'),
      "Specifications": {
        "TopSpeed": 870,
        "Range": 6100,
        "Engines": "2 × CFM56-5B or IAE V2500 turbofans",
        "Service Ceiling": 11900,
        "Crew": 2
      }
    },
  ],
   "boeing2": [
    {
      "id": 3,
      "name": "BOEING 787 DREAMLINER",
      "subtitle": "WIDE-BODY AIRLINER",
      "overview": {
        "type": "Long-Range Wide-Body Airliner",
        "manufacturer": "Boeing",
        "firstFlight": "December 15, 2009",
        "role": "Long-haul passenger transport, cargo operations"
      },
      "tags": ["COMPOSITE", "EFFICIENT", "MODERN"],
      "image": require('../../assets/aircraft/boeing_787.png') , 
      "Specifications": {
        "TopSpeed": 950,
        "Range": 13620,
        "Engines": "2 × General Electric GEnx or Rolls-Royce Trent 1000 turbofans",
        "Service Ceiling": 13100,
        "Crew": 2
      }
    },
    {
      "id": 4,
      "name": "BOEING 777",
      "subtitle": "WIDE-BODY AIRLINER",
      "overview": {
        "type": "Long-Range Wide-Body Airliner",
        "manufacturer": "Boeing",
        "firstFlight": "June 12, 1994",
        "role": "Long-haul passenger transport, freight operations"
      },
      "tags": ["TWIN-ENGINE", "LONG-RANGE", "RELIABLE"],
      "image": require('../../assets/aircraft/boeing_777.png'),
      "Specifications": {
        "TopSpeed": 950,
        "Range": 15860,
        "Engines": "2 × General Electric GE90 or Pratt & Whitney PW4000 turbofans",
        "Service Ceiling": 13100,
        "Crew": 2
      }
    },
  ],
  }

  export { aircraftMilitary, aircraftCommercial };