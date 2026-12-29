export const TABS = {
  "settlement": {
    "t": "Seconds, Not Banking Days",
    "p": "The on-chain leg confirms in seconds and the local payout clears the same day. No cut-off times, no weekend blackout, no float parked with a correspondent bank.",
    "m": [
      [
        "8 sec",
        "Median confirm"
      ],
      [
        "24/7",
        "Every day of year"
      ]
    ],
    "pill": "Settled",
    "from": "$25,000",
    "fromL": "You send · USDC",
    "to": "₦38.67M",
    "toL": "They receive · NGN bank",
    "fee": "$87.50",
    "fx": "1,552.4",
    "eta": "8 sec",
    "chain": "8 sec",
    "local": "Same day",
    "prog": 100
  },
  "timelines": {
    "t": "An ETA You Can Quote",
    "p": "Every payment carries a live arrival estimate built from corridor history, not a vague range. Your customers watch the same clock your operations team does.",
    "m": [
      [
        "98.6%",
        "On-time arrival"
      ],
      [
        "4",
        "Status events"
      ]
    ],
    "pill": "In transit",
    "from": "$8,400",
    "fromL": "You send · USDC",
    "to": "€7,721",
    "toL": "They receive · SEPA",
    "fee": "$16.80",
    "fx": "0.921",
    "eta": "14:32 CET",
    "chain": "6 sec",
    "local": "Today",
    "prog": 68
  },
  "control": {
    "t": "Hold, Release, Refund",
    "p": "Pause a payout, split it, or send it back from one balance view. Approvals, limits and roles sit on the same ledger your finance team reconciles.",
    "m": [
      [
        "1",
        "Unified ledger"
      ],
      [
        "0",
        "Manual journals"
      ]
    ],
    "pill": "Held for approval",
    "from": "$120,000",
    "fromL": "You send · USDT",
    "to": "£94,251",
    "toL": "They receive · Faster Payments",
    "fee": "$240.00",
    "fx": "0.787",
    "eta": "On release",
    "chain": "9 sec",
    "local": "Instant",
    "prog": 45
  },
  "effortless": {
    "t": "Routing, Handled Quietly",
    "p": "One API call moves value across chains and corridors. Orbital picks the route, covers gas and retries in the background when a network congests.",
    "m": [
      [
        "1",
        "API call"
      ],
      [
        "12",
        "Networks routed"
      ]
    ],
    "pill": "Routed via Base",
    "from": "$3,250",
    "fromL": "You send · USDC",
    "to": "R$ 16,573",
    "toL": "They receive · PIX",
    "fee": "$13.00",
    "fx": "5.12",
    "eta": "11 sec",
    "chain": "11 sec",
    "local": "Instant",
    "prog": 100
  }
};

export const HOME_FAQS = [
  [
    "Banking",
    "What do you mean by local rails in each market?",
    "Your platform holds named accounts and pays into each country's domestic clearing system, instead of renting access through layers of intermediaries. A payout arrives looking like a local transfer, not an international wire."
  ],
  [
    "Company",
    "Is Orbital a processor, an exchange, or something else?",
    "Something else. Processors move card money and exchanges trade assets. Orbital is the settlement layer underneath: conversion, corridor routing and one reconciled ledger for platforms."
  ],
  [
    "Stablecoins",
    "Where does the stablecoin stop and bank money start?",
    "At the payout. A stablecoin is a token backed by reserves in a reference currency; Orbital redeems it for fiat as the payment lands, so recipients receive ordinary bank money while the border crossing settles on chain in seconds."
  ],
  [
    "Compliance",
    "Who checks the payments, and against what?",
    "Every account is screened at onboarding and every transfer is monitored against sanctions and travel-rule requirements for its corridor. In this concept demo those checks are simulated and no real money moves."
  ],
  [
    "Company",
    "Who is this actually built for?",
    "Marketplaces paying sellers in many countries, platforms with global contractors, and fintechs that want dollar accounts for their users without building banking relationships market by market."
  ]
];

export const PRODUCTS = {
  "payments": {
    "icon": "send",
    "name": "Payments",
    "tag": "Accept and settle",
    "h": "Accept Stablecoins, Settle In Fiat",
    "p": "Let customers pay in USDC, USDT or EURC while your treasury receives the currency it actually spends. Orbital converts at a locked rate and settles same day.",
    "checks": [
      "Hosted checkout and payment links with locked FX quotes",
      "Automatic conversion to USD, EUR or GBP at settlement",
      "Refunds back to the original wallet or bank account",
      "Webhooks for every state change, from seen to settled"
    ],
    "mock": [
      [
        "Checkout #8412",
        "$4,280.00",
        "Settled"
      ],
      [
        "Invoice INV-2291",
        "€12,940.50",
        "Settled"
      ],
      [
        "Payment link",
        "$860.00",
        "Confirming"
      ]
    ]
  },
  "payouts": {
    "icon": "bolt",
    "name": "Payouts",
    "tag": "Pay anyone, anywhere",
    "h": "Global Payouts Without The Correspondent Chain",
    "p": "Pay sellers, contractors and creators into local bank accounts and cards across 140+ countries. One balance funds every corridor, with fees quoted before you commit.",
    "checks": [
      "Local rails in each market, so payouts land as domestic transfers",
      "Batch files or API, with per recipient status tracking",
      "Fee and FX quoted upfront, locked for 60 seconds",
      "Failed payouts return to your balance automatically"
    ],
    "mock": [
      [
        "Lagos, NGN corridor",
        "₦1,842,000",
        "Settled"
      ],
      [
        "Berlin, SEPA",
        "€3,215.40",
        "Settled"
      ],
      [
        "Sao Paulo, PIX",
        "R$ 9,480.00",
        "In transit"
      ]
    ]
  },
  "wallets": {
    "icon": "wallet",
    "name": "Embedded Wallets",
    "tag": "Wallets for your users",
    "h": "Dollar Wallets Inside Your Product",
    "p": "Give every user a stablecoin wallet with its own deposit addresses, balances and statements, without touching key management or chain infrastructure.",
    "checks": [
      "Unlimited wallets and addresses across major networks",
      "Gas sponsored by Orbital, invisible to your users",
      "Per user limits, freezes and approval rules",
      "Statements and tax exports generated automatically"
    ],
    "mock": [
      [
        "Wallet usr_8812",
        "$2,410.18",
        "Active"
      ],
      [
        "Wallet usr_8813",
        "$940.00",
        "Active"
      ],
      [
        "Wallet usr_8814",
        "€1,205.66",
        "Active"
      ]
    ]
  },
  "cards": {
    "icon": "card",
    "name": "Cards",
    "tag": "Spend the balance",
    "h": "Cards Tied To Stablecoin Balances",
    "p": "Issue virtual and physical cards that spend directly from stablecoin balances, converting at the point of sale with the rate shown in the app.",
    "checks": [
      "Virtual cards in seconds, physical cards in days",
      "Per card limits, merchant controls and instant freeze",
      "Conversion at point of sale, no pre-funding in fiat",
      "Real-time authorisation webhooks for your ledger"
    ],
    "mock": [
      [
        "Card ••3316",
        "$12,345.21",
        "Active"
      ],
      [
        "Card ••9074",
        "£4,208.90",
        "Active"
      ],
      [
        "Card ••4821",
        "€1,930.44",
        "Frozen"
      ]
    ]
  },
  "treasury": {
    "icon": "layers",
    "name": "Treasury",
    "tag": "Hold and convert",
    "h": "Treasury Across Stablecoins And Cash",
    "p": "Hold operating cash in stablecoins and fiat side by side, convert in size at institutional rates and reconcile everything against one immutable ledger.",
    "checks": [
      "Named accounts in USD, EUR and GBP beside stablecoin balances",
      "OTC conversion for large tickets with quoted spreads",
      "Role based approvals for payments above your threshold",
      "Exports that match your accounting system, line for line"
    ],
    "mock": [
      [
        "Operating USDC",
        "$248,500.00",
        "Active"
      ],
      [
        "EUR account",
        "€58,750.00",
        "Active"
      ],
      [
        "GBP account",
        "£41,200.00",
        "Active"
      ]
    ]
  }
};

export const CODE = {
  "curl": "curl https://api.orbital.example/v1/payouts \\\n  -H \"Authorization: Bearer orb_test_...\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"amount\": 1250.00,\n    \"asset\": \"USDC\",\n    \"corridor\": \"NGN_BANK\",\n    \"recipient\": {\n      \"name\": \"Amara Osei\",\n      \"account\": \"0123456789\",\n      \"bank_code\": \"058\"\n    }\n  }'",
  "js": "import Orbital from \"@orbital/sdk\";\n\nconst orbital = new Orbital(process.env.ORBITAL_KEY);\n\nconst payout = await orbital.payouts.create({\n  amount: 1250.00,\n  asset: \"USDC\",\n  corridor: \"NGN_BANK\",\n  recipient: {\n    name: \"Amara Osei\",\n    account: \"0123456789\",\n    bankCode: \"058\"\n  }\n});\n\nconsole.log(payout.status); // \"settled\"",
  "py": "import orbital\n\nclient = orbital.Client(api_key=\"orb_test_...\")\n\npayout = client.payouts.create(\n    amount=1250.00,\n    asset=\"USDC\",\n    corridor=\"NGN_BANK\",\n    recipient={\n        \"name\": \"Amara Osei\",\n        \"account\": \"0123456789\",\n        \"bank_code\": \"058\",\n    },\n)\n\nprint(payout.status)  # settled"
};

export const CORRIDORS = {
  "NGN": {
    "label": "Nigeria, NGN bank",
    "rate": 1552.4,
    "cur": "NGN",
    "fee": 0.0035,
    "sym": "₦"
  },
  "EUR": {
    "label": "Eurozone, SEPA",
    "rate": 0.921,
    "cur": "EUR",
    "fee": 0.002,
    "sym": "€"
  },
  "GBP": {
    "label": "United Kingdom, Faster Payments",
    "rate": 0.787,
    "cur": "GBP",
    "fee": 0.002,
    "sym": "£"
  },
  "BRL": {
    "label": "Brazil, PIX",
    "rate": 5.12,
    "cur": "BRL",
    "fee": 0.004,
    "sym": "R$ "
  },
  "INR": {
    "label": "India, UPI",
    "rate": 83.9,
    "cur": "INR",
    "fee": 0.003,
    "sym": "₹"
  },
  "USD": {
    "label": "United States, FedNow",
    "rate": 1,
    "cur": "USD",
    "fee": 0.0015,
    "sym": "$"
  }
};

export const FAQ_EXTRA = [
  [
    "Pricing",
    "What does a payout actually cost?",
    "A single percentage per corridor, quoted before you send, with the FX rate shown beside it. Use the estimator on the pricing page to model your volume."
  ],
  [
    "Pricing",
    "Are there monthly minimums?",
    "Not on Starter. Growth adds a platform fee in exchange for volume tiered rates, unlimited wallets and named accounts."
  ],
  [
    "Developers",
    "How long does integration take?",
    "Most teams send a first sandbox payout the same day. Production access follows compliance review of your use case and corridors."
  ],
  [
    "Developers",
    "Which networks do you support?",
    "Major stablecoin networks including Ethereum, Solana, Base and Tron, with routing chosen automatically per payment."
  ],
  [
    "Compliance",
    "Is Orbital a real bank?",
    "No. This site is a concept demo built to show the product experience. Figures are sample data, no real money moves, and nothing here is financial advice."
  ]
];

export const USDVAL = { USDC: 1, USDT: 1, EURC: 1.086, GBP: 1.27 };
export const SYM = { USDC: "$", USDT: "$", EURC: "\u20AC", GBP: "\u00A3" };
export const INITIAL_BALANCES = { USDC: 248500, USDT: 96200, EURC: 58750, GBP: 41200 };
export const INITIAL_ACTIVITY = [
  { t: "Payout to Amara Osei", s: "NGN bank corridor", amt: "-\u20A61,842,000", st: "Settled" },
  { t: "Checkout settlement #8412", s: "USDC to USD", amt: "+$4,280.00", st: "Settled" },
  { t: "Conversion EURC to USDC", s: "Treasury rebalance", amt: "+$10,860.00", st: "Settled" },
  { t: "Payout to Studio Mar", s: "PIX corridor", amt: "-R$ 9,480.00", st: "In transit" }
];
export function fmt(n, d = 2) { return n.toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d }); }
