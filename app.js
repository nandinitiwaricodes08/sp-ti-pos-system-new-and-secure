/* ==========================================================================
   SPITI SHOPKEEPER - CORE JAVASCRIPT APPLICATION CONTROLLER
   ========================================================================== */

// 1. Configuration & Initial State Preset
const CURRENCY = '€';
// Fresh install: inventory starts EMPTY. Add products from the Inventory tab.
const DEFAULT_PRODUCTS = [];
/* ---- Old demo catalog kept only as a reference, not used anymore ----
const _OLD_DEMO_CATALOG_REFERENCE_ONLY = [
  { id: "1", barcode: "4014837007700", name: "Anheuser-Busch Bud", category: "Bier vom Fass", price: 3.50, unit: "0,3L", stock: 30, limit: 5 },
  { id: "2", barcode: "4008872001009", name: "Asahi Super Dry", category: "Bier vom Fass", price: 3.80, unit: "0,3L", stock: 30, limit: 5 },
  { id: "3", barcode: "4001433011020", name: "Augustiner", category: "Bier vom Fass", price: 3.50, unit: "0,3L", stock: 30, limit: 5 },
  { id: "4", barcode: "4008467030215", name: "Bayreuther Hell", category: "Bier vom Fass", price: 3.20, unit: "0,3L", stock: 30, limit: 5 },
  { id: "5", barcode: "5010337001001", name: "Becks Pilsen", category: "Bier vom Fass", price: 3.20, unit: "0,3L", stock: 30, limit: 5 },
  { id: "6", barcode: "4008467030018", name: "Berliner Kindl Jubiläum", category: "Bier vom Fass", price: 3.00, unit: "0,3L", stock: 30, limit: 5 },
  { id: "7", barcode: "8001685000015", name: "Birra Moretti", category: "Bier vom Fass", price: 3.80, unit: "0,3L", stock: 30, limit: 5 },
  { id: "8", barcode: "4008467035012", name: "Bitburger", category: "Bier vom Fass", price: 3.20, unit: "0,3L", stock: 30, limit: 5 },
  { id: "9", barcode: "7501064002133", name: "Corona Extra", category: "Bier vom Fass", price: 3.80, unit: "0,3L", stock: 30, limit: 5 },
  { id: "10", barcode: "4006543100012", name: "Flensburger", category: "Bier vom Fass", price: 3.50, unit: "0,3L", stock: 30, limit: 5 },
  { id: "11", barcode: "4008467040016", name: "Franziskaner Hefeweizen", category: "Bier vom Fass", price: 3.50, unit: "0,3L", stock: 30, limit: 5 },
  { id: "12", barcode: "4008467045011", name: "Hasseröder", category: "Bier vom Fass", price: 3.00, unit: "0,3L", stock: 30, limit: 5 },
  { id: "13", barcode: "4008467050015", name: "Jever Pilsner", category: "Bier vom Fass", price: 3.20, unit: "0,3L", stock: 30, limit: 5 },
  { id: "14", barcode: "8594403010038", name: "Kozel Premium Lager", category: "Bier vom Fass", price: 3.20, unit: "0,3L", stock: 30, limit: 5 },
  { id: "15", barcode: "4008467055010", name: "Krombacher", category: "Bier vom Fass", price: 3.20, unit: "0,3L", stock: 30, limit: 5 },
  { id: "16", barcode: "5900854010019", name: "Tyskie", category: "Bier vom Fass", price: 3.00, unit: "0,3L", stock: 30, limit: 5 },
  { id: "17", barcode: "3119780011132", name: "1664 Blanc", category: "Flaschenbier", price: 1.80, unit: "0,33L", stock: 30, limit: 5 },
  { id: "18", barcode: "4001505005114", name: "Augustiner Edelstoff", category: "Flaschenbier", price: 2.00, unit: "0,5L", stock: 30, limit: 5 },
  { id: "19", barcode: "4001505005121", name: "Augustiner Helles", category: "Flaschenbier", price: 1.90, unit: "0,5L", stock: 30, limit: 5 },
  { id: "20", barcode: "4001505010018", name: "Augustiner Alkoholfrei", category: "Flaschenbier", price: 1.80, unit: "0,5L", stock: 30, limit: 5 },
  { id: "21", barcode: "4001505006012", name: "Augustiner Weißbier", category: "Flaschenbier", price: 2.00, unit: "0,5L", stock: 30, limit: 5 },
  { id: "22", barcode: "5010337001506", name: "Becks", category: "Flaschenbier", price: 1.70, unit: "0,33L", stock: 30, limit: 5 },
  { id: "23", barcode: "4008001001006", name: "Berliner Kindl", category: "Flaschenbier", price: 1.50, unit: "0,5L", stock: 30, limit: 5 },
  { id: "24", barcode: "9028800138571", name: "Bulmers Crushed Red", category: "Flaschenbier", price: 2.20, unit: "0,5L", stock: 30, limit: 5 },
  { id: "25", barcode: "4012468301006", name: "Clausthaler Alkoholfrei", category: "Flaschenbier", price: 1.60, unit: "0,5L", stock: 30, limit: 5 },
  { id: "26", barcode: "7501064002140", name: "Corona Extra", category: "Flaschenbier", price: 2.20, unit: "0,33L", stock: 30, limit: 5 },
  { id: "27", barcode: "4006543101009", name: "Flensburger Pilsner", category: "Flaschenbier", price: 1.80, unit: "0,33L", stock: 30, limit: 5 },
  { id: "28", barcode: "4008467040023", name: "Franziskaner Hefeweizen", category: "Flaschenbier", price: 2.00, unit: "0,5L", stock: 30, limit: 5 },
  { id: "29", barcode: "8412766179890", name: "Estrella Galicia", category: "Flaschenbier", price: 2.00, unit: "0,33L", stock: 30, limit: 5 },
  { id: "30", barcode: "4060305010019", name: "Gambrinus", category: "Flaschenbier", price: 1.40, unit: "0,5L", stock: 30, limit: 5 },
  { id: "31", barcode: "4002604001755", name: "Desperados", category: "Flaschenbier", price: 2.20, unit: "0,33L", stock: 30, limit: 5 },
  { id: "32", barcode: "4008467060013", name: "Hasseröder", category: "Flaschenbier", price: 1.50, unit: "0,5L", stock: 30, limit: 5 },
  { id: "33", barcode: "4008467065018", name: "Jever Pilsner", category: "Flaschenbier", price: 1.80, unit: "0,33L", stock: 30, limit: 5 },
  { id: "34", barcode: "8594403011011", name: "Kozel", category: "Flaschenbier", price: 1.70, unit: "0,5L", stock: 30, limit: 5 },
  { id: "35", barcode: "4008467070012", name: "Krombacher Pils", category: "Flaschenbier", price: 1.70, unit: "0,5L", stock: 30, limit: 5 },
  { id: "36", barcode: "8002270386503", name: "Peroni Nastro Azzuro", category: "Flaschenbier", price: 2.20, unit: "0,33L", stock: 30, limit: 5 },
  { id: "37", barcode: "5410316946117", name: "Stella Artois", category: "Flaschenbier", price: 1.80, unit: "0,33L", stock: 30, limit: 5 },
  { id: "38", barcode: "8410525223365", name: "San Miguel", category: "Flaschenbier", price: 1.90, unit: "0,33L", stock: 30, limit: 5 },
  { id: "39", barcode: "5904310231442", name: "Tyskie", category: "Flaschenbier", price: 1.60, unit: "0,5L", stock: 30, limit: 5 },
  { id: "40", barcode: "9008122311920", name: "Gamperl Bock", category: "Flaschenbier", price: 1.80, unit: "0,5L", stock: 30, limit: 5 },
  { id: "41", barcode: "4007752001006", name: "Veltins Pilsner", category: "Flaschenbier", price: 1.80, unit: "0,5L", stock: 30, limit: 5 },
  { id: "42", barcode: "4015617002005", name: "Warsteiner", category: "Flaschenbier", price: 1.70, unit: "0,5L", stock: 30, limit: 5 },
  { id: "43", barcode: "4001506002005", name: "Weihenstephaner Hefe", category: "Flaschenbier", price: 2.10, unit: "0,5L", stock: 30, limit: 5 },
  { id: "44", barcode: "4260043982008", name: "HopfenHeld Blond", category: "Flaschenbier", price: 2.50, unit: "0,33L", stock: 30, limit: 5 },
  { id: "45", barcode: "4260043982015", name: "HopfenHeld German IPA", category: "Flaschenbier", price: 2.50, unit: "0,33L", stock: 30, limit: 5 },
  { id: "46", barcode: "4006912001003", name: "Radler Naturtrüb", category: "Flaschenbier", price: 1.60, unit: "0,5L", stock: 30, limit: 5 },
  { id: "47", barcode: "4260181860012", name: "MiXery Bier+Kola", category: "Flaschenbier", price: 1.70, unit: "0,5L", stock: 30, limit: 5 },
  { id: "48", barcode: "5449000214911", name: "Coca-Cola", category: "Softdrinks", price: 1.50, unit: "0,33L Dose", stock: 30, limit: 5 },
  { id: "49", barcode: "5449000054227", name: "Coca-Cola Light", category: "Softdrinks", price: 1.50, unit: "0,33L Dose", stock: 30, limit: 5 },
  { id: "50", barcode: "5449000054203", name: "Coca-Cola Zero", category: "Softdrinks", price: 1.50, unit: "0,33L Dose", stock: 30, limit: 5 },
  { id: "51", barcode: "5449000000439", name: "Fanta Orange", category: "Softdrinks", price: 1.50, unit: "0,33L Dose", stock: 30, limit: 5 },
  { id: "52", barcode: "5449000054241", name: "Sprite", category: "Softdrinks", price: 1.50, unit: "0,33L Dose", stock: 30, limit: 5 },
  { id: "53", barcode: "5060206942013", name: "Dr Pepper", category: "Softdrinks", price: 1.50, unit: "0,33L Dose", stock: 30, limit: 5 },
  { id: "54", barcode: "9002490100070", name: "Red Bull", category: "Softdrinks", price: 2.00, unit: "0,25L Dose", stock: 30, limit: 5 },
  { id: "55", barcode: "9002490201009", name: "Red Bull Sugar Free", category: "Softdrinks", price: 2.00, unit: "0,25L Dose", stock: 30, limit: 5 },
  { id: "56", barcode: "9002490301006", name: "Red Bull Red Edition", category: "Softdrinks", price: 2.00, unit: "0,25L Dose", stock: 30, limit: 5 },
  { id: "57", barcode: "4008400401621", name: "Monster Energy", category: "Softdrinks", price: 2.50, unit: "0,5L Dose", stock: 30, limit: 5 },
  { id: "58", barcode: "4008400402009", name: "Monster Ultra", category: "Softdrinks", price: 2.50, unit: "0,5L Dose", stock: 30, limit: 5 },
  { id: "59", barcode: "4008400202000", name: "Burn Energy", category: "Softdrinks", price: 1.80, unit: "0,25L Dose", stock: 30, limit: 5 },
  { id: "60", barcode: "4005800105005", name: "Afri-Cola", category: "Softdrinks", price: 1.50, unit: "0,33L Flasche", stock: 30, limit: 5 },
  { id: "61", barcode: "4005800107009", name: "Mezzo Mix", category: "Softdrinks", price: 1.50, unit: "0,33L Dose", stock: 30, limit: 5 },
  { id: "62", barcode: "4260112530010", name: "Club-Mate", category: "Softdrinks", price: 2.00, unit: "0,5L Flasche", stock: 30, limit: 5 },
  { id: "63", barcode: "4260112530027", name: "Club-Mate Ice-T", category: "Softdrinks", price: 2.00, unit: "0,5L Flasche", stock: 30, limit: 5 },
  { id: "64", barcode: "4006912010005", name: "Spezi", category: "Softdrinks", price: 1.50, unit: "0,33L Dose", stock: 30, limit: 5 },
  { id: "65", barcode: "4001733005003", name: "Durstlöscher Multivitamin", category: "Softdrinks", price: 1.20, unit: "0,5L", stock: 30, limit: 5 },
  { id: "66", barcode: "4001733005010", name: "Durstlöscher Waldfrucht", category: "Softdrinks", price: 1.20, unit: "0,5L", stock: 30, limit: 5 },
  { id: "67", barcode: "4000177801108", name: "Volvic Naturell", category: "Softdrinks", price: 1.20, unit: "1,0L", stock: 30, limit: 5 },
  { id: "68", barcode: "4012272028001", name: "Gerolsteiner Sprudel", category: "Softdrinks", price: 1.20, unit: "0,75L", stock: 30, limit: 5 },
  { id: "69", barcode: "4003829001005", name: "Hohes C Orange", category: "Softdrinks", price: 1.50, unit: "0,2L", stock: 30, limit: 5 },
  { id: "70", barcode: "4101800000014", name: "Capri-Sun Multivitamin", category: "Softdrinks", price: 1.00, unit: "0,2L", stock: 30, limit: 5 },
  { id: "71", barcode: "4018100370018", name: "Marlboro Red", category: "Zigaretten", price: 9.00, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "72", barcode: "4018100371015", name: "Marlboro Gold", category: "Zigaretten", price: 9.00, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "73", barcode: "4018100372012", name: "Marlboro Silver", category: "Zigaretten", price: 9.00, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "74", barcode: "4045187300019", name: "L&M Red Label", category: "Zigaretten", price: 8.50, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "75", barcode: "4045187301016", name: "L&M Blue Label", category: "Zigaretten", price: 8.50, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "76", barcode: "4018100376010", name: "Winston Red", category: "Zigaretten", price: 8.50, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "77", barcode: "4018100378014", name: "Camel Filter", category: "Zigaretten", price: 8.90, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "78", barcode: "7622210721723", name: "Philip Morris Blue", category: "Zigaretten", price: 9.00, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "79", barcode: "4045187310015", name: "Gauloises Blondes Blau", category: "Zigaretten", price: 9.50, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "80", barcode: "4045187320014", name: "Lucky Strike Authentic", category: "Zigaretten", price: 8.80, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "81", barcode: "4018100385012", name: "JPS Black", category: "Zigaretten", price: 8.20, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "82", barcode: "4045187330013", name: "Pall Mall Red", category: "Zigaretten", price: 8.00, unit: "10er Pkg.", stock: 30, limit: 5 },
  { id: "83", barcode: "4018100390016", name: "Manitou Organic No.3", category: "Drehtabak", price: 16.50, unit: "30g", stock: 30, limit: 5 },
  { id: "84", barcode: "4045187340012", name: "Pueblo Classic", category: "Drehtabak", price: 14.00, unit: "30g", stock: 30, limit: 5 },
  { id: "85", barcode: "4018100391013", name: "American Spirit Yellow", category: "Drehtabak", price: 21.00, unit: "30g", stock: 30, limit: 5 },
  { id: "86", barcode: "4018100392010", name: "Camel Volume", category: "Drehtabak", price: 18.00, unit: "30g", stock: 30, limit: 5 },
  { id: "87", barcode: "4045187350011", name: "Benson & Hedges Vol. Bag", category: "Drehtabak", price: 19.00, unit: "35g", stock: 30, limit: 5 },
  { id: "88", barcode: "4018100393017", name: "Break Halfzware", category: "Drehtabak", price: 12.50, unit: "30g", stock: 30, limit: 5 },
  { id: "89", barcode: "4060800107056", name: "Lay's Classic", category: "Snacks", price: 1.99, unit: "150g", stock: 30, limit: 5 },
  { id: "90", barcode: "4060800107063", name: "Lay's Paprika", category: "Snacks", price: 1.99, unit: "150g", stock: 30, limit: 5 },
  { id: "91", barcode: "5053990107050", name: "Pringles Original", category: "Snacks", price: 2.49, unit: "165g", stock: 30, limit: 5 },
  { id: "92", barcode: "5053990107067", name: "Pringles Sour Cream", category: "Snacks", price: 2.49, unit: "165g", stock: 30, limit: 5 },
  { id: "93", barcode: "4000521006007", name: "Haribo Goldbären", category: "Snacks", price: 1.29, unit: "75g", stock: 30, limit: 5 },
  { id: "94", barcode: "4008400309002", name: "Twix", category: "Snacks", price: 0.99, unit: "46g", stock: 30, limit: 5 },
  { id: "95", barcode: "4009900408523", name: "Mars", category: "Snacks", price: 0.99, unit: "51g", stock: 30, limit: 5 },
  { id: "96", barcode: "4009900408530", name: "Snickers", category: "Snacks", price: 0.99, unit: "50g", stock: 30, limit: 5 },
  { id: "97", barcode: "4011100027002", name: "Kinder Bueno", category: "Snacks", price: 1.29, unit: "43g", stock: 30, limit: 5 },
  { id: "98", barcode: "7622300441692", name: "Oreo", category: "Snacks", price: 1.49, unit: "154g", stock: 30, limit: 5 },
  { id: "99", barcode: "4066600005123", name: "Takis Fuego", category: "Snacks", price: 2.99, unit: "92g", stock: 30, limit: 5 },
  { id: "100", barcode: "4002240101008", name: "TicTac Mint", category: "Snacks", price: 0.99, unit: "18g", stock: 30, limit: 5 },
  { id: "101", barcode: "4002604001700", name: "Feuerzeug Atomic", category: "Zubehör", price: 3.50, unit: "Stk", stock: 30, limit: 5 },
  { id: "102", barcode: "3009242210049", name: "BIC Feuerzeug", category: "Zubehör", price: 2.50, unit: "Stk", stock: 30, limit: 5 },
  { id: "103", barcode: "4020829000012", name: "Rizla Blättchen King", category: "Zubehör", price: 0.99, unit: "Pkg", stock: 30, limit: 5 },
  { id: "104", barcode: "4020829000029", name: "OCB Premium Blättchen", category: "Zubehör", price: 1.20, unit: "Pkg", stock: 30, limit: 5 },
  { id: "105", barcode: "4020829000043", name: "Gizeh Active Filters", category: "Zubehör", price: 1.50, unit: "Pkg", stock: 30, limit: 5 },
  { id: "106", barcode: "4020829000074", name: "Zig Zag Blättchen", category: "Zubehör", price: 0.99, unit: "Pkg", stock: 30, limit: 5 },
  { id: "107", barcode: "8412766179890", name: "Clipper Berlin", category: "Zubehör", price: 3.00, unit: "Stk", stock: 30, limit: 5 },
  { id: "108", barcode: "8412766179906", name: "Clipper Fernsehturm", category: "Zubehör", price: 3.00, unit: "Stk", stock: 30, limit: 5 }

];
*/

// Assign a starting "cost price" (what the shop paid per unit) to preset products.
// This is only a rough default estimate (~55% of the sale price) so the Finance
// tab has something sensible to show out of the box - the owner should correct
// each product's real purchase cost in the Inventory tab or via Restock.
DEFAULT_PRODUCTS.forEach(p => {
  if (p.costPrice === undefined) {
    p.costPrice = Math.round(p.price * 0.55 * 100) / 100;
  }
});

// App State
let state = {
  inventory: [],
  transactions: [],
  purchases: [], // Stock restock/investment records: { id, timestamp, productId, productName, quantity, costPerUnit, totalCost, note }
  cart: [] // Format: { barcode: string, quantity: number }
};

// DOM Cache
const DOM = {
  // Navigation & Views
  navItems: document.querySelectorAll('.nav-item'),
  views: document.querySelectorAll('.content-view'),
  pageTitle: document.getElementById('page-title'),
  pageSubtitle: document.getElementById('page-subtitle'),
  liveClock: document.getElementById('live-clock'),
  
  // Dashboard Elements
  statRevenue: document.getElementById('stat-revenue'),
  statTransactions: document.getElementById('stat-transactions'),
  statSplit: document.getElementById('stat-split'),
  statSplitDetails: document.getElementById('stat-split-details'),
  statLowStock: document.getElementById('stat-low-stock'),
  statStockAlertCard: document.getElementById('stat-stock-alert-card'),
  soldTodayList: document.getElementById('sold-today-list'),
  chartBarsGroup: document.getElementById('chart-bars-group'),
  chartXLabelsGroup: document.getElementById('chart-x-labels-group'),
  
  // POS Elements
  posBarcodeInput: document.getElementById('pos-barcode-input'),
  btnManualScan: document.getElementById('btn-manual-scan'),
  presetSimulatorList: document.getElementById('preset-simulator-list'),
  cartItemsList: document.getElementById('cart-items-list'),
  cartBadgeCount: document.getElementById('cart-badge-count'),
  btnClearCart: document.getElementById('btn-clear-cart'),
  btnCheckout: document.getElementById('btn-checkout'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  cartTotal: document.getElementById('cart-total'),
  paymentPillCash: document.getElementById('pill-cash'),
  paymentPillCard: document.getElementById('pill-card'),
  paymentRadios: document.getElementsByName('payment_method'),
  
  // Inventory Elements
  inventorySearchInput: document.getElementById('inventory-search-input'),
  inventoryFilterStock: document.getElementById('inventory-filter-stock'),
  inventoryItemsTbody: document.getElementById('inventory-items-tbody'),
  btnAddProduct: document.getElementById('btn-add-product'),
  
  // Transactions Elements
  transactionsSearchInput: document.getElementById('transactions-search-input'),
  transactionsFilterMethod: document.getElementById('transactions-filter-method'),
  transactionsListTbody: document.getElementById('transactions-list-tbody'),
  totalTxLedgerBadge: document.getElementById('total-tx-ledger-badge'),
  btnResetHistory: document.getElementById('btn-reset-history'),
  
  // Product Modal
  productModal: document.getElementById('product-modal'),
  modalTitle: document.getElementById('modal-title'),
  productForm: document.getElementById('product-form'),
  editProductId: document.getElementById('edit-product-id'),
  prodName: document.getElementById('prod-name'),
  prodCategory: document.getElementById('prod-category'),
  prodBarcode: document.getElementById('prod-barcode'),
  prodPrice: document.getElementById('prod-price'),
  prodCostPrice: document.getElementById('prod-cost-price'),
  prodStock: document.getElementById('prod-stock'),
  prodLimit: document.getElementById('prod-limit'),
  prodUnit: document.getElementById('prod-unit'),
  modalBtnCancel: document.getElementById('modal-btn-cancel'),
  modalBtnClose: document.getElementById('modal-btn-close'),
  btnGenerateBarcode: document.getElementById('btn-generate-barcode'),
  
  // Success Modal
  checkoutSuccessModal: document.getElementById('checkout-success-modal'),
  receiptDetails: document.getElementById('receipt-details'),
  btnSuccessClose: document.getElementById('btn-success-close'),

  // Restock Modal
  restockModal: document.getElementById('restock-modal'),
  restockForm: document.getElementById('restock-form'),
  restockProductId: document.getElementById('restock-product-id'),
  restockProductName: document.getElementById('restock-product-name'),
  restockQty: document.getElementById('restock-qty'),
  restockCostPerUnit: document.getElementById('restock-cost-per-unit'),
  restockTotalCost: document.getElementById('restock-total-cost'),
  restockModalBtnCancel: document.getElementById('restock-modal-btn-cancel'),
  restockModalBtnClose: document.getElementById('restock-modal-btn-close'),

  // Finance View Elements
  financePeriodTabs: document.querySelectorAll('.period-tab'),
  financeStatInvested: document.getElementById('finance-stat-invested'),
  financeStatRevenue: document.getElementById('finance-stat-revenue'),
  financeStatProfit: document.getElementById('finance-stat-profit'),
  financeStatMargin: document.getElementById('finance-stat-margin'),
  financeBreakdownTbody: document.getElementById('finance-breakdown-tbody'),
  financeBreakdownHeaderLabel: document.getElementById('finance-breakdown-header-label'),
  btnExportFinanceCsv: document.getElementById('btn-export-finance-csv'),
  btnExportBackup: document.getElementById('btn-export-backup'),
  btnImportBackup: document.getElementById('btn-import-backup'),
  importBackupFileInput: document.getElementById('import-backup-file-input'),
  btnExportInventoryCsv: document.getElementById('btn-export-inventory-csv'),
  btnExportTransactionsCsv: document.getElementById('btn-export-transactions-csv'),
  
  // Toasts
  toastContainer: document.getElementById('toast-container')
};

// ==========================================================================
// 2. Core Initialisation & Storage Functions
// ==========================================================================

function init() {
  loadState();
  setupEventHandlers();
  startClock();
  
  // Switch to initial hash view or default to dashboard
  handleHashChange();
  
  // Update rendering for active view
  renderPresetSimulator();
  
  // PWA Service Worker Registration
  registerServiceWorker();
}

function loadState() {
  try {
    const savedInventory = localStorage.getItem('spiti_inventory');
    const savedTransactions = localStorage.getItem('spiti_transactions');
    const savedPurchases = localStorage.getItem('spiti_purchases');
    
    if (savedInventory) {
      // Always trust whatever is already saved on this device - never
      // auto-replace a shop's real inventory with the preset catalog.
      state.inventory = JSON.parse(savedInventory);
    } else {
      state.inventory = [...DEFAULT_PRODUCTS];
      localStorage.setItem('spiti_inventory', JSON.stringify(state.inventory));
    }
    
    if (savedTransactions) {
      state.transactions = JSON.parse(savedTransactions);
    } else {
      state.transactions = [];
    }

    if (savedPurchases) {
      state.purchases = JSON.parse(savedPurchases);
    } else {
      state.purchases = [];
    }
  } catch (e) {
    console.error('Error loading state from localStorage:', e);
    state.inventory = [...DEFAULT_PRODUCTS];
    state.transactions = [];
    state.purchases = [];
  }
}

function saveState() {
  try {
    localStorage.setItem('spiti_inventory', JSON.stringify(state.inventory));
    localStorage.setItem('spiti_transactions', JSON.stringify(state.transactions));
    localStorage.setItem('spiti_purchases', JSON.stringify(state.purchases));
  } catch (e) {
    console.error('Error saving state to localStorage:', e);
    showToast('Failed to save data. Storage quota exceeded.', 'danger');
  }
}

// ==========================================================================
// 3. Navigation & Routing (SPA)
// ==========================================================================

function setupEventHandlers() {
  // Navigation Tabs Links
  DOM.navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Allow standard link behavior, hash change is handled separately
      // but ensure POS focus is applied if entering POS
    });
  });
  
  window.addEventListener('hashchange', handleHashChange);
  
  // Live POS barcode scanning input handles
  DOM.posBarcodeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      triggerScan();
    }
  });
  
  DOM.btnManualScan.addEventListener('click', triggerScan);
  DOM.btnClearCart.addEventListener('click', clearCart);
  DOM.btnCheckout.addEventListener('click', handleCheckout);
  
  // POS payment pills visual update
  DOM.paymentPillCash.addEventListener('click', () => selectPaymentMethod('Cash'));
  DOM.paymentPillCard.addEventListener('click', () => selectPaymentMethod('Card'));
  
  // Inventory Filtering & Search
  DOM.inventorySearchInput.addEventListener('input', renderInventoryGrid);
  DOM.inventoryFilterStock.addEventListener('change', renderInventoryGrid);
  DOM.btnAddProduct.addEventListener('click', () => openProductModal());
  
  // Modal controllers
  DOM.modalBtnCancel.addEventListener('click', closeProductModal);
  DOM.modalBtnClose.addEventListener('click', closeProductModal);
  DOM.productForm.addEventListener('submit', handleProductFormSubmit);
  DOM.btnGenerateBarcode.addEventListener('click', handleBarcodeGeneration);
  
  // Transactions Controllers
  DOM.transactionsSearchInput.addEventListener('input', renderTransactionsList);
  DOM.transactionsFilterMethod.addEventListener('change', renderTransactionsList);
  DOM.btnResetHistory.addEventListener('click', handleResetHistory);

  // Restock Modal Controllers
  DOM.restockModalBtnCancel.addEventListener('click', closeRestockModal);
  DOM.restockModalBtnClose.addEventListener('click', closeRestockModal);
  DOM.restockForm.addEventListener('submit', handleRestockFormSubmit);
  DOM.restockQty.addEventListener('input', updateRestockTotalCost);
  DOM.restockCostPerUnit.addEventListener('input', updateRestockTotalCost);

  // Finance View Controllers
  DOM.financePeriodTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      DOM.financePeriodTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderFinance();
    });
  });
  DOM.btnExportFinanceCsv.addEventListener('click', exportFinanceCsv);
  DOM.btnExportBackup.addEventListener('click', exportFullBackup);
  DOM.btnImportBackup.addEventListener('click', () => DOM.importBackupFileInput.click());
  DOM.importBackupFileInput.addEventListener('change', handleImportBackupFile);
  DOM.btnExportInventoryCsv.addEventListener('click', exportInventoryCsv);
  DOM.btnExportTransactionsCsv.addEventListener('click', exportTransactionsCsv);
  
  // Success Celebration Closing
  DOM.btnSuccessClose.addEventListener('click', () => {
    DOM.checkoutSuccessModal.classList.remove('active');
    // Set focus back to barcode input for next sale
    setTimeout(() => DOM.posBarcodeInput.focus(), 150);
  });

  // Global document keydown handler to intercept hardware barcode scanners on the POS screen
  document.addEventListener('keydown', (e) => {
    // Only activate focus intercept if we are on the POS view and a modal is not open
    if (window.location.hash !== '#pos') return;
    if (DOM.productModal.classList.contains('active') || DOM.checkoutSuccessModal.classList.contains('active')) return;
    
    // If they are actively focusing on another input/select element, do not hijack
    if (document.activeElement && (
      document.activeElement.tagName === 'INPUT' || 
      document.activeElement.tagName === 'SELECT' || 
      document.activeElement.tagName === 'TEXTAREA'
    )) {
      return;
    }
    
    // If the key is a printable digit, focus the scanner input automatically!
    // Hardware scanner injects numbers rapidly, triggering keydown.
    if (e.key >= '0' && e.key <= '9') {
      DOM.posBarcodeInput.focus();
      // Browser automatically appends the pressed character to the input when it receives focus!
    }
  });
}

function handleHashChange() {
  const hash = window.location.hash || '#dashboard';
  
  // Remove active state from all items and views
  DOM.navItems.forEach(item => item.classList.remove('active'));
  DOM.views.forEach(view => view.classList.remove('active'));
  
  // Match view elements
  const targetViewId = `view-${hash.replace('#', '')}`;
  const targetBtnId = `tab-btn-${hash.replace('#', '')}`;
  
  const targetView = document.getElementById(targetViewId);
  const targetBtn = document.getElementById(targetBtnId);
  
  if (targetView && targetBtn) {
    targetView.classList.add('active');
    targetBtn.classList.add('active');
    
    // Update headers
    updateHeaderDetails(hash);
  }
  
  // View specific triggers
  if (hash === '#dashboard') {
    renderDashboard();
  } else if (hash === '#pos') {
    renderCart();
    setTimeout(() => DOM.posBarcodeInput.focus(), 100);
  } else if (hash === '#inventory') {
    renderInventoryGrid();
  } else if (hash === '#transactions') {
    renderTransactionsList();
  } else if (hash === '#finance') {
    renderFinance();
  }
}

function updateHeaderDetails(hash) {
  let title = 'Dashboard Overview';
  let subtitle = 'Real-time store performance & metrics';
  
  switch (hash) {
    case '#dashboard':
      title = 'Dashboard Overview';
      subtitle = 'Real-time store performance & metrics';
      break;
    case '#pos':
      title = 'Checkout Register';
      subtitle = 'Scan barcodes or select simulated products to fill cart';
      break;
    case '#inventory':
      title = 'Inventory Details';
      subtitle = 'Manage retail stock products, pricing, and barcodes';
      break;
    case '#transactions':
      title = 'Transaction Logs';
      subtitle = 'Historical records of all shopping checkouts registered';
      break;
    case '#finance':
      title = 'Finance & Profit';
      subtitle = 'Track stock investment, revenue, and profit over time';
      break;
  }
  
  DOM.pageTitle.textContent = title;
  DOM.pageSubtitle.textContent = subtitle;
}

// Live Clock UI
function startClock() {
  function updateTime() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    DOM.liveClock.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
  }
  
  updateTime();
  setInterval(updateTime, 1000);
}

// ==========================================================================
// 4. Barcode Simulator & POS Cart System
// ==========================================================================

function renderPresetSimulator() {
  DOM.presetSimulatorList.innerHTML = '';
  
  state.inventory.forEach(product => {
    const btn = document.createElement('button');
    btn.className = 'simulator-btn';
    btn.title = `Simulate scan of ${product.name}`;
    btn.innerHTML = `
      <span class="sim-name">${escapeHtml(product.name)}${product.unit ? ` (${escapeHtml(product.unit)})` : ''}</span>
      <span class="sim-barcode">⚡ ${product.barcode}</span>
      <span class="sim-price">${CURRENCY}${product.price.toFixed(2)}</span>
    `;
    
    btn.addEventListener('click', () => {
      addToCart(product.barcode);
    });
    
    DOM.presetSimulatorList.appendChild(btn);
  });
}

function triggerScan() {
  const code = DOM.posBarcodeInput.value.trim();
  if (!code) return;
  
  addToCart(code);
  DOM.posBarcodeInput.value = '';
  DOM.posBarcodeInput.focus();
}

function addToCart(barcode) {
  // Find product
  const product = state.inventory.find(p => p.barcode === barcode);
  
  if (!product) {
    showToast(`Barcode "${barcode}" not recognized. Check inventory registry.`, 'danger');
    return;
  }
  
  // Verify overall product stock availability
  if (product.stock <= 0) {
    showToast(`"${product.name}" is completely out of stock. Cannot add to cart.`, 'danger');
    return;
  }
  
  // Find existing in cart
  const cartIndex = state.cart.findIndex(item => item.barcode === barcode);
  
  if (cartIndex > -1) {
    const nextQty = state.cart[cartIndex].quantity + 1;
    if (nextQty > product.stock) {
      showToast(`Cannot add more. Limit reached. Total stock of "${product.name}" is only ${product.stock}.`, 'warning');
      return;
    }
    state.cart[cartIndex].quantity = nextQty;
  } else {
    state.cart.push({ barcode: barcode, quantity: 1 });
  }
  
  showToast(`Scanned: ${product.name} (${CURRENCY}${product.price.toFixed(2)})`, 'success');
  renderCart();
  
  // Flash effect on scanning card
  const scanCard = document.querySelector('.scanning-card');
  if (scanCard) {
    scanCard.style.borderColor = 'var(--color-accent)';
    scanCard.style.boxShadow = '0 0 35px var(--color-accent-glow)';
    setTimeout(() => {
      scanCard.style.borderColor = '';
      scanCard.style.boxShadow = '';
    }, 300);
  }
}

function updateCartQuantity(barcode, delta) {
  const cartIndex = state.cart.findIndex(item => item.barcode === barcode);
  if (cartIndex === -1) return;
  
  const product = state.inventory.find(p => p.barcode === barcode);
  if (!product) return;
  
  const currentItem = state.cart[cartIndex];
  const newQty = currentItem.quantity + delta;
  
  if (newQty <= 0) {
    removeFromCart(barcode);
    return;
  }
  
  if (newQty > product.stock) {
    showToast(`Stock limit reached. Only ${product.stock} units of "${product.name}" available.`, 'warning');
    return;
  }
  
  currentItem.quantity = newQty;
  renderCart();
}

function removeFromCart(barcode) {
  state.cart = state.cart.filter(item => item.barcode !== barcode);
  showToast(`Item removed from cart.`, 'warning');
  renderCart();
}

function clearCart() {
  state.cart = [];
  renderCart();
  showToast('Shopping cart cleared.', 'warning');
}

function selectPaymentMethod(method) {
  // Update state radio inputs
  DOM.paymentRadios.forEach(radio => {
    if (radio.value === method) {
      radio.checked = true;
    }
  });
  
  // Update UI indicators
  if (method === 'Cash') {
    DOM.paymentPillCash.classList.add('active');
    DOM.paymentPillCard.classList.remove('active');
  } else {
    DOM.paymentPillCard.classList.add('active');
    DOM.paymentPillCash.classList.remove('active');
  }
}

function getSelectedPaymentMethod() {
  let selected = 'Cash';
  DOM.paymentRadios.forEach(radio => {
    if (radio.checked) selected = radio.value;
  });
  return selected;
}

function renderCart() {
  const container = DOM.cartItemsList;
  container.innerHTML = '';
  
  let subtotal = 0;
  let totalItemsCount = 0;
  
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-state">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </div>
        <p class="main-text">Cart is Empty</p>
        <p class="sub-text">Scan a barcode or click simulation buttons to add items to the cart.</p>
      </div>
    `;
    DOM.btnCheckout.disabled = true;
    DOM.btnClearCart.disabled = true;
    DOM.cartBadgeCount.style.display = 'none';
  } else {
    DOM.btnCheckout.disabled = false;
    DOM.btnClearCart.disabled = false;
    
    state.cart.forEach(cartItem => {
      const product = state.inventory.find(p => p.barcode === cartItem.barcode);
      if (!product) return;
      
      const itemSubtotal = product.price * cartItem.quantity;
      subtotal += itemSubtotal;
      totalItemsCount += cartItem.quantity;
      
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div class="cart-item-details">
          <span class="cart-item-name">${escapeHtml(product.name)}${product.unit ? ` (${escapeHtml(product.unit)})` : ''}</span>
          <span class="cart-item-barcode">Code: ${product.barcode}</span>
          <span class="cart-item-pricing">${CURRENCY}${product.price.toFixed(2)} each</span>
        </div>
        
        <div class="cart-qty-control">
          <button class="qty-btn" onclick="updateCartQuantity('${product.barcode}', -1)">−</button>
          <span class="qty-value">${cartItem.quantity}</span>
          <button class="qty-btn" onclick="updateCartQuantity('${product.barcode}', 1)">+</button>
        </div>
        
        <span class="cart-item-total">${CURRENCY}${itemSubtotal.toFixed(2)}</span>
        
        <button class="btn-remove-item" onclick="removeFromCart('${product.barcode}')" title="Remove Item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
        </button>
      `;
      
      container.appendChild(div);
    });
    
    DOM.cartBadgeCount.textContent = totalItemsCount;
    DOM.cartBadgeCount.style.display = 'block';
  }
  
  DOM.cartSubtotal.textContent = `${CURRENCY}${subtotal.toFixed(2)}`;
  DOM.cartTotal.textContent = `${CURRENCY}${subtotal.toFixed(2)}`;
}

// Add these to window so standard inline onclick works correctly
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;

// ==========================================================================
// 5. Checkout & Transaction Logs
// ==========================================================================

function handleCheckout() {
  if (state.cart.length === 0) return;
  
  const paymentMethod = getSelectedPaymentMethod();
  const txTime = new Date();
  
  // double check inventory levels are sufficient before submitting
  let hasStockError = false;
  
  state.cart.forEach(cartItem => {
    const product = state.inventory.find(p => p.barcode === cartItem.barcode);
    if (!product || product.stock < cartItem.quantity) {
      showToast(`Stock levels shifted! "${product ? product.name : 'Unknown Product'}" has insufficient stock.`, 'danger');
      hasStockError = true;
    }
  });
  
  if (hasStockError) return;
  
  // Deduct stock and assemble receipt items
  const receiptItems = [];
  let txTotal = 0;
  let txCost = 0;
  
  state.cart.forEach(cartItem => {
    const product = state.inventory.find(p => p.barcode === cartItem.barcode);
    
    // deduct stock
    product.stock -= cartItem.quantity;
    
    const rowCost = product.price * cartItem.quantity;
    const unitCostPrice = typeof product.costPrice === 'number' ? product.costPrice : 0;
    const rowCostBasis = unitCostPrice * cartItem.quantity;
    txTotal += rowCost;
    txCost += rowCostBasis;
    
    receiptItems.push({
      barcode: product.barcode,
      name: product.name,
      price: product.price,
      costPrice: unitCostPrice,
      unit: product.unit || '',
      quantity: cartItem.quantity,
      total: rowCost,
      costTotal: rowCostBasis
    });
  });
  
  // Create Transaction Record
  const txId = `TX-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
  const newTransaction = {
    id: txId,
    timestamp: txTime.toISOString(),
    items: receiptItems,
    total: txTotal,
    costTotal: txCost,
    profitTotal: txTotal - txCost,
    paymentMethod: paymentMethod
  };
  
  // Prepend to transaction array
  state.transactions.unshift(newTransaction);
  
  // Save State
  saveState();
  
  // Populate Celebration Receipt Modal
  populateReceiptDetails(newTransaction);
  
  // Reset Cart
  state.cart = [];
  
  // Re-render views
  renderCart();
  renderPresetSimulator(); // In case stock numbers displayed or items shift
  
  // Trigger successful animation overlay
  DOM.checkoutSuccessModal.classList.add('active');
  showToast('Checkout Complete! Ledger recorded.', 'success');
}

function populateReceiptDetails(tx) {
  let itemsHtml = '';
  
  tx.items.forEach(item => {
    itemsHtml += `
      <div class="receipt-row">
        <span>${escapeHtml(item.name)}${item.unit ? ` (${escapeHtml(item.unit)})` : ''} (x${item.quantity})</span>
        <span>${CURRENCY}${item.total.toFixed(2)}</span>
      </div>
    `;
  });
  
  DOM.receiptDetails.innerHTML = `
    <div class="receipt-row">
      <strong>Receipt ID:</strong>
      <strong class="tx-id-badge">${tx.id}</strong>
    </div>
    <div class="receipt-row">
      <span>Date & Time:</span>
      <span>${formatDate(new Date(tx.timestamp))}</span>
    </div>
    <div class="receipt-row">
      <span>Payment Ledger:</span>
      <span class="badge-tx-method ${tx.paymentMethod}">${tx.paymentMethod}</span>
    </div>
    <hr style="border: 0; border-top: 1px dashed var(--border-glass); margin: 8px 0;">
    ${itemsHtml}
    <div class="receipt-row receipt-total">
      <span>Grand Total:</span>
      <span>${CURRENCY}${tx.total.toFixed(2)}</span>
    </div>
  `;
}

function renderTransactionsList() {
  const tbody = DOM.transactionsListTbody;
  tbody.innerHTML = '';
  
  const searchVal = DOM.transactionsSearchInput.value.toLowerCase().trim();
  const methodFilter = DOM.transactionsFilterMethod.value;
  
  let filtered = state.transactions;
  
  // Search filter
  if (searchVal) {
    filtered = filtered.filter(tx => {
      const matchId = tx.id.toLowerCase().includes(searchVal);
      const matchItems = tx.items.some(item => item.name.toLowerCase().includes(searchVal) || item.barcode.includes(searchVal));
      return matchId || matchItems;
    });
  }
  
  // Method Filter
  if (methodFilter !== 'all') {
    filtered = filtered.filter(tx => tx.paymentMethod === methodFilter);
  }
  
  DOM.totalTxLedgerBadge.textContent = `${filtered.length} Record${filtered.length === 1 ? '' : 's'}`;
  
  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-muted py-5">No matching transactions found in database ledger.</td>
      </tr>
    `;
    return;
  }
  
  filtered.forEach(tx => {
    const date = new Date(tx.timestamp);
    const itemsDescription = tx.items.map(item => `${item.name} (x${item.quantity})`).join(', ');
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="tx-id-badge">${tx.id}</span></td>
      <td>${formatDate(date)}</td>
      <td>
        <div class="tx-items-cell" title="${escapeHtml(itemsDescription)}">
          ${escapeHtml(itemsDescription)}
        </div>
      </td>
      <td class="text-center"><span class="badge-tx-method ${tx.paymentMethod}">${tx.paymentMethod}</span></td>
      <td class="text-right font-bold text-success">${CURRENCY}${tx.total.toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function handleResetHistory() {
  if (confirm('CAUTION: Are you sure you want to completely wipe all past transaction logs? This does not reset inventory levels.')) {
    state.transactions = [];
    saveState();
    renderTransactionsList();
    showToast('Transaction log history fully cleared.', 'warning');
  }
}

// ==========================================================================
// 6. Inventory CRUD Operations
// ==========================================================================

function renderInventoryGrid() {
  const tbody = DOM.inventoryItemsTbody;
  tbody.innerHTML = '';
  
  const searchVal = DOM.inventorySearchInput.value.toLowerCase().trim();
  const stockFilter = DOM.inventoryFilterStock.value;
  
  let filtered = state.inventory;
  
  // Apply Search
  if (searchVal) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(searchVal) || 
      p.category.toLowerCase().includes(searchVal) || 
      p.barcode.includes(searchVal)
    );
  }
  
  // Apply Stock Filters
  if (stockFilter !== 'all') {
    filtered = filtered.filter(p => {
      if (stockFilter === 'out') return p.stock === 0;
      if (stockFilter === 'low') return p.stock > 0 && p.stock <= p.limit;
      if (stockFilter === 'normal') return p.stock > p.limit;
    });
  }
  
  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center text-muted py-5">No matching products found in inventory.</td>
      </tr>
    `;
    return;
  }
  
  filtered.forEach(product => {
    // Determine stock level pill color & text
    let statusText = `${product.stock} Stk`;
    
    if (product.stock === 0) {
      statusText = '0 (Out of Stock)';
    } else if (product.stock <= product.limit) {
      statusText = `${product.stock} (Low Stock)`;
    }
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight: 700; color: #fff;">
        ${escapeHtml(product.name)}
        ${product.unit ? `<span style="font-size: 0.8rem; color: var(--text-secondary); font-weight: normal; margin-left: 4px;">(${escapeHtml(product.unit)})</span>` : ''}
      </td>
      <td><span class="tx-id-badge">${product.barcode}</span></td>
      <td class="text-muted" style="font-size: 0.85rem;">${product.category}</td>
      <td class="text-center">
        <span class="${product.stock === 0 ? 'text-danger' : (product.stock <= product.limit ? 'text-warning' : 'text-success')}" style="font-weight: 700;">
          ${statusText}
        </span>
      </td>
      <td class="text-right font-bold text-success">${CURRENCY}${product.price.toFixed(2)}</td>
      <td class="text-right text-muted">${CURRENCY}${(product.costPrice || 0).toFixed(2)}</td>
      <td class="text-right" style="padding-right: 20px;">
        <div class="card-actions" style="justify-content: flex-end; gap: 8px;">
          <button class="action-icon-btn restock-btn" onclick="openRestockModal('${product.id}')" title="Restock (log stock purchase / investment)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>
          </button>
          <button class="action-icon-btn edit-btn" onclick="openProductModal('${product.id}')" title="Edit Product">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="action-icon-btn delete-btn" onclick="deleteProduct('${product.id}')" title="Delete Product">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Add these to window so standard inline onclick works correctly
window.openProductModal = openProductModal;
window.deleteProduct = deleteProduct;
window.openRestockModal = openRestockModal;

function openProductModal(productId = null) {
  DOM.productForm.reset();
  
  if (productId) {
    // Editing existing product
    const product = state.inventory.find(p => p.id === productId);
    if (!product) return;
    
    DOM.modalTitle.textContent = 'Edit Product Details';
    DOM.editProductId.value = product.id;
    DOM.prodName.value = product.name;
    DOM.prodCategory.value = product.category;
    DOM.prodBarcode.value = product.barcode;
    DOM.prodPrice.value = product.price;
    DOM.prodCostPrice.value = typeof product.costPrice === 'number' ? product.costPrice : '';
    DOM.prodStock.value = product.stock;
    DOM.prodLimit.value = product.limit;
    DOM.prodUnit.value = product.unit || '';
  } else {
    // Adding new product
    DOM.modalTitle.textContent = 'Add New Product';
    DOM.editProductId.value = '';
  }
  
  DOM.productModal.classList.add('active');
  setTimeout(() => DOM.prodName.focus(), 150);
}

function closeProductModal() {
  DOM.productModal.classList.remove('active');
}

function handleBarcodeGeneration() {
  // Generate EAN-13 structure: country prefix + manufacturer + product + check
  const randomSuffix = Math.floor(100000000 + Math.random() * 900000000).toString();
  DOM.prodBarcode.value = '500' + randomSuffix; // '500' is UK prefix, looks highly authentic
  showToast('Standard retail EAN-13 barcode generated.', 'success');
}

function handleProductFormSubmit(e) {
  e.preventDefault();
  
  const id = DOM.editProductId.value;
  const name = DOM.prodName.value.trim();
  const category = DOM.prodCategory.value;
  const barcode = DOM.prodBarcode.value.trim();
  const price = parseFloat(DOM.prodPrice.value);
  const costPriceRaw = DOM.prodCostPrice.value.trim();
  const costPrice = costPriceRaw === '' ? 0 : parseFloat(costPriceRaw);
  const stock = parseInt(DOM.prodStock.value);
  const limit = parseInt(DOM.prodLimit.value);
  const unit = DOM.prodUnit.value.trim();
  
  if (!name || !barcode || isNaN(price) || isNaN(stock) || isNaN(limit) || isNaN(costPrice)) {
    showToast('Please fill in all required inputs correctly.', 'danger');
    return;
  }
  
  // Check for duplicate barcode in OTHER products
  const barcodeConflict = state.inventory.find(p => p.barcode === barcode && p.id !== id);
  if (barcodeConflict) {
    showToast(`Barcode "${barcode}" is already registered to "${barcodeConflict.name}". Barcodes must be unique.`, 'danger');
    return;
  }
  
  if (id) {
    // Edit existing product
    const product = state.inventory.find(p => p.id === id);
    if (product) {
      product.name = name;
      product.category = category;
      product.barcode = barcode;
      product.price = price;
      product.costPrice = costPrice;
      product.stock = stock;
      product.limit = limit;
      product.unit = unit;
      showToast(`Product "${name}" updated successfully.`, 'success');
    }
  } else {
    // Add new product
    const newProduct = {
      id: Date.now().toString(),
      name,
      category,
      barcode,
      price,
      costPrice,
      stock,
      limit,
      unit
    };
    state.inventory.push(newProduct);

    // Log the initial stock as an investment/purchase record, so it shows up
    // in the Finance tab right away, instead of only counting future restocks.
    if (stock > 0 && costPrice > 0) {
      state.purchases.push({
        id: `PUR-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: new Date().toISOString(),
        productId: newProduct.id,
        productName: name,
        quantity: stock,
        costPerUnit: costPrice,
        totalCost: stock * costPrice,
        note: 'Initial stock'
      });
    }

    showToast(`New product "${name}" added to inventory.`, 'success');
  }
  
  saveState();
  closeProductModal();
  renderInventoryGrid();
  renderPresetSimulator(); // Keep register simulator matches synced!
}

function deleteProduct(productId) {
  const product = state.inventory.find(p => p.id === productId);
  if (!product) return;
  
  if (confirm(`Are you absolutely sure you want to delete "${product.name}" from the inventory register?`)) {
    // Also remove from active shopping cart if there
    state.cart = state.cart.filter(item => item.barcode !== product.barcode);
    
    state.inventory = state.inventory.filter(p => p.id !== productId);
    
    saveState();
    renderInventoryGrid();
    renderPresetSimulator();
    renderCart();
    showToast(`"${product.name}" deleted from register.`, 'warning');
  }
}

// ==========================================================================
// 6b. Restock Modal (logs stock purchases as investment records)
// ==========================================================================

function openRestockModal(productId) {
  const product = state.inventory.find(p => p.id === productId);
  if (!product) return;

  DOM.restockForm.reset();
  DOM.restockProductId.value = product.id;
  DOM.restockProductName.textContent = `${product.name}${product.unit ? ` (${product.unit})` : ''}`;
  DOM.restockCostPerUnit.value = typeof product.costPrice === 'number' && product.costPrice > 0 ? product.costPrice : '';
  DOM.restockQty.value = '';
  updateRestockTotalCost();

  DOM.restockModal.classList.add('active');
  setTimeout(() => DOM.restockQty.focus(), 150);
}

function closeRestockModal() {
  DOM.restockModal.classList.remove('active');
}

function updateRestockTotalCost() {
  const qty = parseFloat(DOM.restockQty.value) || 0;
  const cost = parseFloat(DOM.restockCostPerUnit.value) || 0;
  DOM.restockTotalCost.textContent = `${CURRENCY}${(qty * cost).toFixed(2)}`;
}

function handleRestockFormSubmit(e) {
  e.preventDefault();

  const productId = DOM.restockProductId.value;
  const product = state.inventory.find(p => p.id === productId);
  if (!product) {
    closeRestockModal();
    return;
  }

  const qty = parseInt(DOM.restockQty.value);
  const costPerUnit = parseFloat(DOM.restockCostPerUnit.value);

  if (isNaN(qty) || qty <= 0 || isNaN(costPerUnit) || costPerUnit < 0) {
    showToast('Please enter a valid quantity and cost per unit.', 'danger');
    return;
  }

  // Increase stock and remember this as the product's latest purchase cost
  product.stock += qty;
  product.costPrice = costPerUnit;

  // Log the purchase as an investment record
  state.purchases.push({
    id: `PUR-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`,
    timestamp: new Date().toISOString(),
    productId: product.id,
    productName: product.name,
    quantity: qty,
    costPerUnit: costPerUnit,
    totalCost: qty * costPerUnit,
    note: 'Restock'
  });

  saveState();
  closeRestockModal();
  renderInventoryGrid();
  renderPresetSimulator();
  showToast(`Restocked ${qty}x "${product.name}" for ${CURRENCY}${(qty * costPerUnit).toFixed(2)}.`, 'success');
}

// ==========================================================================
// 7. Dashboard Computations & SVG Chart Rendering
// ==========================================================================

function renderDashboard() {
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  
  let revenueToday = 0;
  let txTodayCount = 0;
  let cashTotal = 0;
  let cardTotal = 0;
  
  const todayTransactions = state.transactions.filter(tx => {
    const txDate = new Date(tx.timestamp);
    return txDate >= todayStart;
  });
  
  txTodayCount = todayTransactions.length;
  
  todayTransactions.forEach(tx => {
    revenueToday += tx.total;
    if (tx.paymentMethod === 'Cash') {
      cashTotal += tx.total;
    } else {
      cardTotal += tx.total;
    }
  });
  
  // Update Overview statistics card values
  DOM.statRevenue.textContent = `${CURRENCY}${revenueToday.toFixed(2)}`;
  DOM.statTransactions.textContent = txTodayCount;
  
  // Payment split display
  if (revenueToday === 0) {
    DOM.statSplit.textContent = '0% Cash / 0% Card';
  } else {
    const cashPct = Math.round((cashTotal / revenueToday) * 100);
    const cardPct = 100 - cashPct;
    DOM.statSplit.textContent = `${cashPct}% Cash / ${cardPct}% Card`;
  }
  DOM.statSplitDetails.textContent = `Cash: ${CURRENCY}${cashTotal.toFixed(2)} | Card: ${CURRENCY}${cardTotal.toFixed(2)}`;
  
  // Low Stock alerting calculation
  const lowStockProducts = state.inventory.filter(p => p.stock <= p.limit);
  DOM.statLowStock.textContent = lowStockProducts.length;
  
  if (lowStockProducts.length > 0) {
    DOM.statStockAlertCard.classList.add('active-alert');
    DOM.statStockAlertCard.style.cursor = 'pointer';
    // Clicking takes user to inventory filtered by low stock
    DOM.statStockAlertCard.onclick = () => {
      window.location.hash = '#inventory';
      DOM.inventoryFilterStock.value = 'low';
      renderInventoryGrid();
    };
  } else {
    DOM.statStockAlertCard.classList.remove('active-alert');
    DOM.statStockAlertCard.style.cursor = 'default';
    DOM.statStockAlertCard.onclick = null;
  }
  
  // Products Sold Today Aggregation table rendering
  renderProductsSoldTodayTable(todayTransactions);
  
  // SVG Hourly Sales Trend Chart rendering
  renderSvgHourlySalesChart(todayTransactions);
}

function renderProductsSoldTodayTable(transactions) {
  const container = DOM.soldTodayList;
  container.innerHTML = '';
  
  const soldProducts = {}; // key: barcode, val: { name, quantity, revenue }
  
  transactions.forEach(tx => {
    tx.items.forEach(item => {
      if (soldProducts[item.barcode]) {
        soldProducts[item.barcode].quantity += item.quantity;
        soldProducts[item.barcode].revenue += item.total;
      } else {
        soldProducts[item.barcode] = {
          name: item.name,
          quantity: item.quantity,
          revenue: item.total
        };
      }
    });
  });
  
  const soldArray = Object.values(soldProducts).sort((a, b) => b.quantity - a.quantity);
  
  if (soldArray.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="3" class="text-center text-muted py-4">No products sold today. Run checkouts to populate dashboard metrics.</td>
      </tr>
    `;
    return;
  }
  
  soldArray.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="font-bold">${escapeHtml(item.name)}</td>
      <td class="text-right font-bold">${item.quantity}</td>
      <td class="text-right text-success font-bold">${CURRENCY}${item.revenue.toFixed(2)}</td>
    `;
    container.appendChild(tr);
  });
}

function renderSvgHourlySalesChart(transactions) {
  const barsGroup = DOM.chartBarsGroup;
  const labelsGroup = DOM.chartXLabelsGroup;
  
  barsGroup.innerHTML = '';
  labelsGroup.innerHTML = '';
  
  // Define time slots for the bar chart: 9am to 8pm
  const hoursConfig = [
    { label: '09:00', start: 9, end: 10, total: 0 },
    { label: '10:00', start: 10, end: 11, total: 0 },
    { label: '11:00', start: 11, end: 12, total: 0 },
    { label: '12:00', start: 12, end: 13, total: 0 },
    { label: '13:00', start: 13, end: 14, total: 0 },
    { label: '14:00', start: 14, end: 15, total: 0 },
    { label: '15:00', start: 15, end: 16, total: 0 },
    { label: '16:00', start: 16, end: 17, total: 0 },
    { label: '17:00', start: 17, end: 18, total: 0 },
    { label: '18:00', start: 18, end: 19, total: 0 },
    { label: '19:00', start: 19, end: 20, total: 0 },
    { label: '20:00', start: 20, end: 21, total: 0 }
  ];
  
  // Allocate transactions to hourly slots
  transactions.forEach(tx => {
    const txTime = new Date(tx.timestamp);
    const txHour = txTime.getHours();
    
    const slot = hoursConfig.find(h => txHour >= h.start && txHour < h.end);
    if (slot) {
      slot.total += tx.total;
    }
  });
  
  // Find max total to scale the chart dynamically
  const maxTotal = Math.max(10, ...hoursConfig.map(h => h.total));
  
  // Defs block for gradient stroke support
  barsGroup.innerHTML = `
    <defs>
      <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="var(--color-accent)"/>
        <stop offset="100%" stop-color="var(--color-primary)"/>
      </linearGradient>
    </defs>
  `;
  
  // Chart dimensions in SVG coordinates: width 500, height 200
  // Left margin 40, Right margin 20 (content width 440)
  // Bottom line at Y = 170. Top line at Y = 20. Bar height space = 150
  
  const chartWidth = 440;
  const startX = 45;
  const bottomY = 170;
  const maxBarHeight = 140;
  
  const slotCount = hoursConfig.length;
  const slotWidth = chartWidth / slotCount;
  const barWidth = Math.min(22, slotWidth * 0.6);
  
  hoursConfig.forEach((slot, index) => {
    const centerX = startX + (index * slotWidth) + (slotWidth / 2);
    const barX = centerX - (barWidth / 2);
    
    // Scale bar height based on transactions
    const barHeight = Math.round((slot.total / maxTotal) * maxBarHeight);
    const barY = bottomY - barHeight;
    
    // 1. Draw glowing bar
    if (barHeight > 0) {
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', barX);
      rect.setAttribute('y', barY);
      rect.setAttribute('width', barWidth);
      rect.setAttribute('height', barHeight);
      rect.setAttribute('class', 'chart-bar');
      
      // Floating title on hover
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = `${slot.label} Sales: ${CURRENCY}${slot.total.toFixed(2)}`;
      rect.appendChild(title);
      
      barsGroup.appendChild(rect);
    }
    
    // 2. Add X-Axis hourly label
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', centerX);
    text.setAttribute('y', 188);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('class', 'chart-text');
    text.textContent = slot.label.split(':')[0] + 'h'; // shorten label to '9h', '10h'
    labelsGroup.appendChild(text);
  });
}

// ==========================================================================
// 7b. Finance & Profit Tracking (Investment / Revenue / Profit)
// ==========================================================================

function getSelectedFinancePeriod() {
  const activeTab = document.querySelector('.period-tab.active');
  return activeTab ? activeTab.dataset.period : 'day';
}

// Returns a grouping key for a given date, based on granularity ('day' | 'month' | 'year')
function getPeriodKey(date, granularity) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  if (granularity === 'year') return `${year}`;
  if (granularity === 'month') return `${year}-${month}`;
  return `${year}-${month}-${day}`;
}

function formatPeriodKeyLabel(key, granularity) {
  if (granularity === 'year') return key;
  if (granularity === 'month') {
    const [y, m] = key.split('-');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthNames[parseInt(m) - 1]} ${y}`;
  }
  // day: key is YYYY-MM-DD -> DD/MM/YYYY
  const [y, m, d] = key.split('-');
  return `${d}/${m}/${y}`;
}

// Aggregates all purchases (investment) & transactions (revenue/profit) into
// per-period buckets. Returns a Map sorted from most recent to oldest.
function aggregateFinanceByPeriod(granularity) {
  const buckets = new Map(); // key -> { invested, revenue, cost, profit }

  function ensureBucket(key) {
    if (!buckets.has(key)) {
      buckets.set(key, { invested: 0, revenue: 0, cost: 0, profit: 0 });
    }
    return buckets.get(key);
  }

  state.purchases.forEach(purchase => {
    const key = getPeriodKey(new Date(purchase.timestamp), granularity);
    const bucket = ensureBucket(key);
    bucket.invested += purchase.totalCost;
  });

  state.transactions.forEach(tx => {
    const key = getPeriodKey(new Date(tx.timestamp), granularity);
    const bucket = ensureBucket(key);
    bucket.revenue += tx.total;
    // Older transactions recorded before cost tracking was added won't have
    // costTotal/profitTotal - in that case we simply can't know their cost.
    const cost = typeof tx.costTotal === 'number' ? tx.costTotal : 0;
    const profit = typeof tx.profitTotal === 'number' ? tx.profitTotal : tx.total;
    bucket.cost += cost;
    bucket.profit += profit;
  });

  // Sort keys descending (most recent period first)
  const sortedKeys = Array.from(buckets.keys()).sort().reverse();
  const sortedMap = new Map();
  sortedKeys.forEach(key => sortedMap.set(key, buckets.get(key)));
  return sortedMap;
}

function renderFinance() {
  const granularity = getSelectedFinancePeriod();
  const buckets = aggregateFinanceByPeriod(granularity);

  // Overall totals across everything currently recorded
  let totalInvested = 0;
  let totalRevenue = 0;
  let totalProfit = 0;

  buckets.forEach(bucket => {
    totalInvested += bucket.invested;
    totalRevenue += bucket.revenue;
    totalProfit += bucket.profit;
  });

  DOM.financeStatInvested.textContent = `${CURRENCY}${totalInvested.toFixed(2)}`;
  DOM.financeStatRevenue.textContent = `${CURRENCY}${totalRevenue.toFixed(2)}`;
  DOM.financeStatProfit.textContent = `${CURRENCY}${totalProfit.toFixed(2)}`;

  const margin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;
  DOM.financeStatMargin.textContent = `${margin.toFixed(1)}%`;

  // Update the breakdown table header label to match granularity
  const headerLabels = { day: 'Day', month: 'Month', year: 'Year' };
  DOM.financeBreakdownHeaderLabel.textContent = headerLabels[granularity] || 'Period';

  // Render breakdown rows
  const tbody = DOM.financeBreakdownTbody;
  tbody.innerHTML = '';

  if (buckets.size === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-muted py-5">No financial activity recorded yet. Restock products and complete sales to see data here.</td>
      </tr>
    `;
    return;
  }

  buckets.forEach((bucket, key) => {
    const bucketMargin = bucket.revenue > 0 ? (bucket.profit / bucket.revenue) * 100 : 0;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight: 700; color: #fff;">${formatPeriodKeyLabel(key, granularity)}</td>
      <td class="text-right text-warning">${CURRENCY}${bucket.invested.toFixed(2)}</td>
      <td class="text-right text-success">${CURRENCY}${bucket.revenue.toFixed(2)}</td>
      <td class="text-right ${bucket.profit >= 0 ? 'text-success' : 'text-danger'}" style="font-weight: 700;">${CURRENCY}${bucket.profit.toFixed(2)}</td>
      <td class="text-right text-muted">${bucketMargin.toFixed(1)}%</td>
    `;
    tbody.appendChild(tr);
  });
}

// ---- Export & Backup ----

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function csvEscape(value) {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

// Exports a day-by-day financial ledger as a CSV file that opens directly in
// Excel / Google Sheets / Numbers - this file lives on the device's disk, so
// it survives even if the app's local storage is ever cleared or reset.
function exportFinanceCsv() {
  const buckets = aggregateFinanceByPeriod('day');

  if (buckets.size === 0) {
    showToast('No financial data to export yet.', 'warning');
    return;
  }

  const rows = [['Date', 'Invested (Stock Purchases)', 'Revenue (Sales)', 'Profit', 'Profit Margin %']];

  // Export oldest -> newest for a natural reading ledger
  const keys = Array.from(buckets.keys()).sort();
  keys.forEach(key => {
    const bucket = buckets.get(key);
    const margin = bucket.revenue > 0 ? (bucket.profit / bucket.revenue) * 100 : 0;
    rows.push([
      formatPeriodKeyLabel(key, 'day'),
      bucket.invested.toFixed(2),
      bucket.revenue.toFixed(2),
      bucket.profit.toFixed(2),
      margin.toFixed(1)
    ]);
  });

  const csvContent = rows.map(row => row.map(csvEscape).join(',')).join('\n');
  const dateStamp = new Date().toISOString().slice(0, 10);
  downloadFile(`spiti-finance-report-${dateStamp}.csv`, csvContent, 'text/csv;charset=utf-8;');
  showToast('Finance report exported. Open it with Excel, Numbers, or Google Sheets.', 'success');
}

// Exports every product currently in Inventory (barcode, name, category,
// price, unit, stock, limit, cost price) as a CSV file. This is the file to
// send back to Claude later if you want your real inventory turned into the
// app's new permanent default catalog - it has every field needed to rebuild
// the product list exactly.
function exportInventoryCsv() {
  if (!state.inventory || state.inventory.length === 0) {
    showToast('No inventory data to export yet.', 'warning');
    return;
  }

  const rows = [['ID', 'Barcode', 'Name', 'Category', 'Price', 'Unit', 'Stock', 'Low Stock Limit', 'Cost Price']];

  state.inventory.forEach(p => {
    rows.push([
      p.id != null ? p.id : '',
      p.barcode || '',
      p.name || '',
      p.category || '',
      typeof p.price === 'number' ? p.price.toFixed(2) : '',
      p.unit || '',
      typeof p.stock === 'number' ? p.stock : '',
      typeof p.limit === 'number' ? p.limit : '',
      typeof p.costPrice === 'number' ? p.costPrice.toFixed(2) : ''
    ]);
  });

  const csvContent = rows.map(row => row.map(csvEscape).join(',')).join('\n');
  const dateStamp = new Date().toISOString().slice(0, 10);
  downloadFile(`spiti-inventory-${dateStamp}.csv`, csvContent, 'text/csv;charset=utf-8;');
  showToast('Inventory exported. Open it with Excel, Numbers, or Google Sheets.', 'success');
}

// Exports every individual sale (one row per item sold) with date/time,
// transaction ID, payment method, quantity, price, and profit. This is the
// detailed day-by-day transaction log, as opposed to the aggregated summary
// in the Finance CSV export above.
function exportTransactionsCsv() {
  if (!state.transactions || state.transactions.length === 0) {
    showToast('No transactions to export yet.', 'warning');
    return;
  }

  const rows = [[
    'Date/Time', 'Transaction ID', 'Payment Method', 'Product Barcode', 'Product Name',
    'Quantity', 'Unit Price', 'Line Total', 'Line Cost', 'Line Profit'
  ]];

  // Oldest -> newest for a natural reading ledger
  const sorted = [...state.transactions].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  sorted.forEach(tx => {
    const when = formatDate(new Date(tx.timestamp));
    (tx.items || []).forEach(item => {
      const lineProfit = (item.total || 0) - (item.costTotal || 0);
      rows.push([
        when,
        tx.id || '',
        tx.paymentMethod || '',
        item.barcode || '',
        item.name || '',
        item.quantity != null ? item.quantity : '',
        typeof item.price === 'number' ? item.price.toFixed(2) : '',
        typeof item.total === 'number' ? item.total.toFixed(2) : '',
        typeof item.costTotal === 'number' ? item.costTotal.toFixed(2) : '',
        lineProfit.toFixed(2)
      ]);
    });
  });

  const csvContent = rows.map(row => row.map(csvEscape).join(',')).join('\n');
  const dateStamp = new Date().toISOString().slice(0, 10);
  downloadFile(`spiti-transactions-${dateStamp}.csv`, csvContent, 'text/csv;charset=utf-8;');
  showToast('Transactions exported. Open it with Excel, Numbers, or Google Sheets.', 'success');
}


// backup file the owner can save anywhere on the device (cloud drive, email,
// USB stick, etc). This is the safety net: even if the app / browser storage
// is wiped, cleared, or the app is reinstalled, this file can restore everything.
function exportFullBackup() {
  const backup = {
    type: 'spiti-pos-backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    inventory: state.inventory,
    transactions: state.transactions,
    purchases: state.purchases
  };

  const dateStamp = new Date().toISOString().slice(0, 10);
  downloadFile(`spiti-pos-backup-${dateStamp}.json`, JSON.stringify(backup, null, 2), 'application/json');
  showToast('Full data backup downloaded. Keep this file somewhere safe.', 'success');
}

function handleImportBackupFile(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target.result);

      if (!data || !Array.isArray(data.inventory) || !Array.isArray(data.transactions)) {
        showToast('This file does not look like a valid Spiti POS backup.', 'danger');
        return;
      }

      if (!confirm('Restoring this backup will REPLACE all current inventory, transactions, and purchase records on this device. Continue?')) {
        return;
      }

      state.inventory = data.inventory;
      state.transactions = data.transactions;
      state.purchases = Array.isArray(data.purchases) ? data.purchases : [];

      saveState();
      renderInventoryGrid();
      renderPresetSimulator();
      renderTransactionsList();
      renderDashboard();
      renderFinance();

      showToast('Backup restored successfully.', 'success');
    } catch (err) {
      console.error('Error restoring backup:', err);
      showToast('Failed to read backup file. It may be corrupted.', 'danger');
    } finally {
      // Reset the file input so the same file can be re-selected later if needed
      e.target.value = '';
    }
  };
  reader.readAsText(file);
}

// ==========================================================================
// 8. Utility & Notification Functions
// ==========================================================================

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconSvg = '';
  if (type === 'success') {
    iconSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';
  } else if (type === 'warning') {
    iconSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
  } else if (type === 'danger') {
    iconSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
  }
  
  toast.innerHTML = `
    <div class="toast-icon">${iconSvg}</div>
    <div class="toast-message">${escapeHtml(message)}</div>
  `;
  
  DOM.toastContainer.appendChild(toast);
  
  // Animate Entrance
  setTimeout(() => toast.classList.add('show'), 50);
  
  // Auto dismiss
  setTimeout(() => {
    toast.classList.remove('show');
    // Remove from DOM when fade complete
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

function formatDate(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  let hours = date.getHours();
  let minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  
  hours = hours % 12;
  hours = hours ? hours : 12;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  
  return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('service-worker.js')
        .then((reg) => {
          console.log('[PWA] Service Worker registered successfully, scope:', reg.scope);
        })
        .catch((err) => {
          console.error('[PWA] Service Worker registration failed:', err);
        });
    });
  }
}

// Kickoff
window.addEventListener('DOMContentLoaded', init);

