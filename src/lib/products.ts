import type { ImageMetadata } from "astro";

// Every listing photo under src/images/products/<slug>/, keyed by path.
// Files are numbered in display order, so a plain sort gives the gallery order.
const photoFiles = import.meta.glob<{ default: ImageMetadata }>("../images/products/*/*.png", { eager: true });

export interface ProductImage {
	src: ImageMetadata;
	alt: string;
}

export interface Product {
	slug: string;
	/** Short display name: page H1, cards and navigation. */
	name: string;
	/** "Basic" or "Pro" for the paired workbooks. */
	edition?: "Basic" | "Pro";
	/** One line on cards: what this edition does, or what Pro adds for the extra $7. */
	difference: string;
	/** Figures from the worked example shown in the hero image, shown near the top of the page. */
	highlights?: { label: string; value: string }[];
	/** Setups only: the scope, shown before the first buy button. */
	scope?: string[];
	/** The draft's full title, used as the page H1 and in the title tag. */
	title: string;
	/** Price in US dollars. */
	price: number;
	payhipKey: string;
	group: "food" | "bar" | "bundle" | "services" | "setup";
	/** One-sentence summary, used under the H1, on cards and as the meta description. */
	summary: string;
	/** The draft's Description section, kept as plain text and rendered by src/lib/description.ts. */
	description: string;
	/** Alt text in display order, one per photo file. */
	alts: string[];
	/** Slugs of related products, or an empty list to link back to /shop. */
	related: string[];
	/** Small text under each buy button. */
	deliveryNote: string;
}

/** Payhip checkout on my own subdomain. A product's buy link is CHECKOUT_BASE_URL + its Payhip key. */
export const CHECKOUT_BASE_URL = "https://checkout.methodandmeasure.com/buy?link=";

export function checkoutUrl(product: Product): string {
	return `${CHECKOUT_BASE_URL}${product.payhipKey}`;
}

const WORKBOOK_NOTE = "Secure checkout. No account needed. Your files arrive by email right after payment.";
const SETUP_NOTE = "Secure checkout. No account needed. Your guide to what to send arrives by email right after payment.";

export const products: Product[] = [
	{
		slug: "food-cost-calculator",
		name: "Food Cost Calculator — Basic",
		edition: "Basic",
		difference: "Cost every dish from your ingredient prices and get a suggested menu price.",
		highlights: [
			{ label: "Clam chowder, per portion", value: "$2.01" },
			{ label: "Food cost", value: "30.9%" },
			{ label: "Suggested price", value: "$7.25" },
		],
		title:
			"Restaurant Food Cost Calculator, Recipe Costing and Menu Pricing Spreadsheet, Excel and Google Sheets",
		price: 7.99,
		payhipKey: "unscv",
		group: "food",
		summary: "Know exactly what every plate costs and what to charge for it.",
		related: ["food-cost-calculator-pro", "food-cost-setup"],
		deliveryNote: WORKBOOK_NOTE,
		alts: [
			"Know what every plate costs: the Menu Pricing tab showing New England clam chowder at $2.01 per portion, a 30.9% food cost and a $7.25 suggested price",
			"Is your best seller actually making money? Most kitchens find out at the end of the quarter; this tells you at the point you set the price",
			"What you get: a worked example workbook, an empty starter workbook and Google Sheets instructions, with Start Here and Instructions tabs built in",
			"The Ingredients tab: type what you pay and the pack size, and the cost per usable gram, mL or item is worked out for you",
			"The Recipes tab costing three dishes, with yield, waste and portion size each counted once",
			"The Menu Pricing tab showing food cost percentage, margin and a suggested price for every dish",
			"A printable recipe card for New England clam chowder, with the ingredient list, costs and method",
			"The Health Check tab, which flags any cost that is missing, stale or out of range before it can make a wrong price look right",
			"Built for restaurants, cafes, food trucks, bakeries and caterers",
		],
		description: `Know exactly what every plate costs and what to charge for it. Enter what you pay for your ingredients once, add your recipes, and the workbook works out cost per portion, food cost percentage and a suggested menu price for every dish.

Built by someone who has run restaurant and bar operations and costed menus the hard way.

WHAT YOU GET

  - Food Costing and Menu Pricing Workbook, Basic edition (.xlsx)
  - Two copies: one filled with a worked example (clam chowder, Caesar salad, braised beef) and one empty starter file. Plus a Google Sheets version: a one-page PDF with Make a copy links, set up to warn you before you type over a calculated cell
  - Step-by-step Start Here and Instructions tabs built into the workbook

WHAT IT DOES

  - Ingredients: type what you pay and the pack size; cost per usable gram, mL or item is worked out for you, including trim loss
  - Recipes: batch size, portion size, cooking yield and production waste, each counted once
  - Menu Pricing: food cost per portion, food cost %, food contribution, and a suggested price for every dish
  - Suggested prices round up to the next 25 cents by default, or to endings like .95 or .99
  - Recipe Cards: pick a dish and print a one-page card for the kitchen
  - Cost Trace: shows how every cost was built, line by line, so you can check it
  - Health Check: tells you whether your costs can be trusted right now
  - US and metric units, including weight to volume conversions
  - Holds 400 ingredients, 150 recipes and 2,400 recipe lines

WHAT YOU NEED

  - Microsoft Excel 2016 or later (Windows or Mac), Microsoft 365, or a free Google account for Google Sheets
  - Designed for a desktop or laptop. It can be viewed on a phone, but entering data is easiest on a computer.
  - No macros, add-ons or subscriptions

WHAT THIS DOES NOT DO

  - No inventory or stock tracking, purchase orders or waste logs
  - No nutrition or allergen information
  - No POS import, and no labor cost per dish
  - No sales mix, menu engineering, supplier price history or saved snapshots
  - Sub-recipes (a sauce used inside a dish) are not part of the Basic edition

Recording what sold, menu engineering, supplier price history and a labor and overhead view are in the Pro edition, sold separately.

PREFER IT DONE FOR YOU

The Done For You Food Cost Setup Service builds a completed Pro workbook from your own costs and recipes. Already bought a workbook? Use code SETUPCREDIT15 at checkout for $15 off the setup.

HOW DELIVERY WORKS This is an instant digital download. Nothing will be shipped. Your download link appears on screen and is sent to your email. Using Google Sheets? Open the PDF in your download and click Make a copy. The copy is saved to your own Google Drive.

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbook does arithmetic on the numbers you enter. It is not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com. If the file will not open, I will help you get it working.`,
	},
	{
		slug: "food-cost-calculator-pro",
		name: "Food Cost Calculator — Pro",
		edition: "Pro",
		difference: "For $7 more, record what sold and see which dishes sell and what each one contributes.",
		highlights: [
			{ label: "Braised beef chuck", value: "Star" },
			{ label: "Contribution each", value: "$6.28" },
			{ label: "Period contribution", value: "$596.54" },
		],
		title:
			"Menu Engineering and Food Cost Calculator PRO, Recipe Costing and Menu Pricing Spreadsheet, Excel and Google Sheets",
		price: 14.99,
		payhipKey: "yL6Pa",
		group: "food",
		summary: "Cost your menu, then find out which dishes are actually carrying it.",
		related: ["food-cost-calculator", "food-cost-setup"],
		deliveryNote: WORKBOOK_NOTE,
		alts: [
			"Find out which dishes are actually carrying the menu: the Menu Engineering tab ranking three dishes, with braised beef chuck marked a Star at $6.28 contribution each and $596.54 for the period",
			"The Prime Cost tab: food cost plus a labor allowance for every dish, and what is left after overhead",
			"The Sales Lines tab, where what sold in each period weights the food cost percentage",
			"The Price Trends tab listing which ingredients moved since the last invoice, by how much, and the effect on each dish",
			"The Menu Pricing tab showing cost per portion, food cost percentage, margin and a suggested price",
			"The Snapshot Compare tab comparing two saved periods dish by dish, including dishes that appear in only one",
			"The Scenario Analysis tab modeling an 8% ingredient increase against current prices, labeled as estimates",
			"The Dashboard tab summarizing the period on one page: food cost spread, menu engineering counts, biggest earners and thinnest margins",
			"Everything in the Basic edition, too: ingredients and recipes, menu pricing and recipe cards, Cost Trace and Health Check",
		],
		description: `Cost your menu, then find out which dishes are actually carrying it. Enter what sold in a period and every dish is placed by how much it sells against how much it earns, so you can see the difference between a popular dish and a profitable one.

Everything in the Basic edition is here too: ingredients, recipes, yield and waste, food cost %, suggested pricing and printable recipe cards. Pro adds the tools a kitchen needs once it is watching sales, supplier prices and labor.

Built by someone who has run restaurant and bar operations and costed menus the hard way.

WHAT YOU GET

  - Food Costing and Menu Pricing Workbook, Pro edition (.xlsx)
  - Two copies: one filled with a worked example and one empty starter file. Plus a Google Sheets version: a one-page PDF with Make a copy links, set up to warn you before you type over a calculated cell
  - Step-by-step Start Here and Instructions tabs built into the workbook

WHAT PRO ADDS

  - Sales periods and sales lines: enter what sold, and the food cost % for the period is weighted by what actually went out instead of being an average of the menu
  - Menu Engineering: every dish placed by how much it sells against how much it earns - Star, Plowhorse, Puzzle or Dog - with a plain action for each, and the popularity threshold shown on the sheet rather than buried in a formula
  - Price History and Price Trends: log what you were invoiced and see which ingredients moved, by how much, and what that did to each dish. Costs can be read as at a date you choose, so an invoice dated after it is ignored
  - Snapshots and Snapshot Compare: save a point-in-time record of your costs and prices, then compare any two periods, including dishes that appear in only one. Saved by hand, on purpose - see the note below
  - Pricing Scenarios and Scenario Analysis: model an ingredient increase and a pricing strategy - hold the price, hit a target food cost, or add a percentage - and see the effect before you commit. Clearly labeled as estimates and kept separate from your live costs
  - Prime Cost: food cost plus a labor allowance, the number most kitchens watch, with what is left after overhead. Labor and overhead are allowances you set, not measured costs
  - Dashboard: the period on one page
  - Holds 1,000 ingredients, 500 recipes and 6,000 recipe lines, plus 60 sales periods, 3,600 sales lines, 3,000 price history rows and 1,500 snapshot rows

EVERYTHING IN THE BASIC EDITION

  - Ingredients with cost per usable gram, mL or item worked out for you, including trim loss
  - Recipes: batch size, portion size, cooking yield and production waste, each counted once
  - Menu Pricing: cost per portion, food cost %, contribution and a suggested price
  - Recipe Cards, Cost Trace and Health Check
  - US and metric units, including weight to volume conversions

ABOUT SNAPSHOTS

A spreadsheet cell holds either a formula, which recalculates, or a value that something wrote into it. With no macros, only you can write a fixed value - so saving a snapshot is a copy and a paste that you do, with the steps printed on the tab. Nothing captures one on a schedule, and the workbook does not pretend otherwise. What it does do is check every row you paste and tell you whether it really is fixed.

WHAT YOU NEED

  - Microsoft Excel 2016 or later (Windows or Mac), Microsoft 365, or a free Google account for Google Sheets
  - Designed for a desktop or laptop. It can be viewed on a phone, but entering data is easiest on a computer.
  - No macros, add-ons or subscriptions

WHAT THIS DOES NOT DO

  - No inventory or stock tracking, purchase orders or waste logs
  - No nutrition or allergen information
  - No POS import
  - Sub-recipes (a sauce used inside a dish) are not included
  - Labor and overhead on Prime Cost are flat allowances you set, not measured payroll
  - Snapshots are saved by hand, not captured automatically
  - Scenario figures are estimates. Adopting a price is something you do yourself

PREFER IT DONE FOR YOU

The Done For You Food Cost Setup Service builds this Pro workbook from your own costs and recipes. Already bought a workbook? Use code SETUPCREDIT15 at checkout for $15 off the setup.

HOW DELIVERY WORKS This is an instant digital download. Nothing will be shipped. Your download link appears on screen and is sent to your email. Using Google Sheets? Open the PDF in your download and click Make a copy. The copy is saved to your own Google Drive.

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbook does arithmetic on the numbers you enter. It is not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com. If the file will not open, I will help you get it working.`,
	},
	{
		slug: "bar-pour-cost-calculator",
		name: "Bar Pour Cost Calculator — Basic",
		edition: "Basic",
		difference: "Cost every cocktail and pour from your bottle prices and get a suggested price.",
		highlights: [
			{ label: "Margarita, cost per drink", value: "$3.37" },
			{ label: "Pour cost vs 20% target", value: "25.9%" },
			{ label: "Suggested price", value: "$17.00" },
		],
		title: "Bar Pour Cost Calculator, Cocktail Costing and Drink Pricing Spreadsheet, Excel and Google Sheets",
		price: 7.99,
		payhipKey: "aKp0i",
		group: "bar",
		summary: "Know what every drink costs to pour and what to charge for it.",
		related: ["cocktail-batch-builder-pro", "bar-pour-cost-setup"],
		deliveryNote: WORKBOOK_NOTE,
		alts: [
			"Know what every drink costs to pour: the Drink Pricing tab showing a Margarita at $3.37 per drink, a 25.9% pour cost against a 20% target and a $17.00 suggested price",
			"Your pour cost is a number you should not be guessing: most bars find out at inventory, this tells you at the point you set the price",
			"What you get: a worked example workbook for a small cocktail bar, an empty starter workbook and Google Sheets instructions",
			"The Inventory tab: type what you pay and the bottle size, and cost per ounce is worked out, with a shelf count and an ORDER flag below par",
			"The Cocktail Builder tab, where each cocktail is built once and garnish, pour cost and price follow",
			"The Pours tab pricing shots, wine by the glass, draft pints and bottled beer, each with its own target",
			"A printable drink spec card for a Margarita, with the build, costs and method",
			"The Health Check tab, which flags any cost that is missing, stale or out of range",
			"Built for cocktail bars, restaurants, pubs and taprooms, bar managers and beverage directors",
		],
		description: `Know what every drink costs to pour and what to charge for it. Enter what you pay for each bottle once, build your cocktails, and the workbook works out cost per drink, pour cost percentage and a suggested price for every cocktail, shot, glass of wine and pint.

Built by someone who has run restaurant and bar operations and costed a drink menu the hard way.

WHAT YOU GET

  - Bar Pour Cost and Cocktail Costing Workbook, Basic edition (.xlsx)
  - Two copies: one filled with a worked example (a small cocktail bar with six cocktails, three house syrups and juices, and seven straight pours) and one empty starter file. Plus a Google Sheets version: a one-page PDF with Make a copy links, set up to warn you before you type over a calculated cell
  - Step-by-step Start Here and Instructions tabs built into the workbook

WHAT IT DOES

  - Inventory: type what you pay and the bottle size. Cost per ounce is worked out for you, including case buying and draft loss
  - Shelf count: count full and open bottles to see what your stock is worth, with an ORDER flag when you drop below par
  - Cocktails: cost per drink including garnish, pour cost % and a suggested price
  - House batch items: build simple syrup, fresh juice or infusions once, then use them in any cocktail
  - Pours: shots, neat pours, wine by the glass or bottle, draft pints and bottled beer, each with its own target
  - Drink Pricing: every cocktail and pour in one sortable list, flagged when pour cost drifts from its target
  - Summary: average pour cost, inventory value by category and pour cost by menu section
  - Drink Cards: pick a drink and print a spec card with the build and method
  - Cost Trace: shows how any one drink's cost was built, line by line, so you can check it
  - Health Check: tells you whether your costs can be trusted right now
  - Bar units built in: fluid ounces, dashes, barspoons, mL, liters and gallons for kegs
  - Holds 400 inventory items, 150 drinks and batch items, 1,200 recipe lines and 200 pours

WHAT YOU NEED

  - Microsoft Excel 2016 or later (Windows or Mac), Microsoft 365, or a free Google account for Google Sheets
  - Designed for a desktop or laptop. It can be viewed on a phone, but entering data is easiest on a computer.
  - No macros, add-ons or subscriptions

WHAT THIS DOES NOT DO

  - No usage or variance tracking from one count to the next, waste logs or purchase orders
  - No large-format batched cocktails or keg yield tools
  - No sales mix, menu engineering, supplier price history or saved snapshots
  - No POS import, and no labor cost per drink

Scaling a batch, recording what sold and tracking supplier prices are in the Pro edition, sold separately.

PREFER IT DONE FOR YOU

The Done For You Bar Pour Cost Setup Service builds a completed Pro workbook from your own bottle costs and specs. Already bought a workbook? Use code SETUPCREDIT15 at checkout for $15 off the setup.

HOW DELIVERY WORKS This is an instant digital download. Nothing will be shipped. Your download link appears on screen and is sent to your email. Using Google Sheets? Open the PDF in your download and click Make a copy. The copy is saved to your own Google Drive.

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbook does arithmetic on the numbers you enter. It is not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com. If the file will not open, I will help you get it working.`,
	},
	{
		slug: "cocktail-batch-builder-pro",
		name: "Bar Pour Cost Calculator — Pro",
		edition: "Pro",
		difference: "For $7 more, it adds cocktail batching, sales analysis and supplier price tracking.",
		highlights: [
			{ label: "Moscow Mule, 12 servings", value: "Batch $16.84" },
			{ label: "Cost per drink", value: "$1.40" },
			{ label: "Volume after dilution", value: "1,037.2 mL" },
		],
		title:
			"Cocktail Batch Builder, Bar Pour Cost Calculator and Drink Pricing Spreadsheet PRO, Excel and Google Sheets",
		price: 14.99,
		payhipKey: "Wdfp7",
		group: "bar",
		summary: "Scale one cocktail for a full service, account for dilution, and print a prep card for your team.",
		related: ["bar-pour-cost-calculator", "bar-pour-cost-setup"],
		deliveryNote: WORKBOOK_NOTE,
		alts: [
			"Batch a cocktail properly: the Batch Builder tab scaling a Moscow Mule to 12 servings, a $16.84 batch at $1.40 per drink and 1,037.2 mL after dilution",
			"A Batch Prep Card for the bench, listing what to make ahead, what to add at service, the yield, the cost and the method",
			"The Menu Engineering tab placing each drink as a Star, Plowhorse, Puzzle or Dog, with a plain action for each",
			"The Drink Pricing tab listing every cocktail and pour in one sortable list",
			"The Price Trends tab showing which items moved, by how much, and what that did to each drink",
			"The Snapshot Compare tab comparing two saved periods side by side",
			"The Scenario Analysis tab modeling a supplier increase before you commit to it, labeled as estimates",
			"The Dashboard tab summarizing the period on one page",
			"Everything in the Basic edition, too: inventory, cocktails and pours, drink pricing, summary and drink cards, Cost Trace and Health Check",
		],
		description: `Batch a cocktail properly, with the Drink Batch Builder.

Take one cocktail recipe, tell it how many servings you need, and it scales every line of the build to match - no more multiplying a spec by 40 on the back of a docket and hoping.

Say how much dilution to allow and it states the batch volume before and after, so you know what you will actually be pouring from.

Mark anything that only goes in at the pass - soda, ice, a garnish, a float - and it is held out of the make-ahead quantities and listed separately, so the soda does not go flat sitting in the container overnight.

Then it gives you a Batch Prep Card: a one-page card for the bench with what to make ahead, what to add at service, what the batch yields, what it cost and the method.

And because it is the same workbook, the batch is costed from the same bottle prices as everything else - so you know what the batch cost and what each serving out of it costs.

Everything in the Basic edition is here too: inventory, cocktails, house batch items, straight pours, pour cost % and suggested pricing. Pro adds the tools a bar needs once it is batching drinks, tracking what sells and watching supplier prices.

Built by someone who has run restaurant and bar operations and costed a drink menu the hard way.

WHAT YOU GET

  - Bar Pour Cost and Cocktail Costing Workbook, Pro edition (.xlsx)
  - Two copies: one filled with a worked example and one empty starter file. Plus a Google Sheets version: a one-page PDF with Make a copy links, set up to warn you before you type over a calculated cell
  - Step-by-step Start Here and Instructions tabs built into the workbook

WHAT PRO ADDS

  - Drink Batch Builder: pick a drink and a number of servings, and every line of the build scales. Anything you mark as added at service is flagged per ingredient and left out of the make-ahead quantities. Optional dilution, stated before and after, so you know the volume you will actually pour from
  - Batch Prep Card: a one-page card for the bench - what to make ahead, what to add at service, what it yields, what it cost, and the method
  - Sales periods and drink sales: enter what sold, and the pour cost % for the period is weighted by what actually went out instead of being an average of the menu
  - Menu Engineering: every drink placed by how much it sells against how much it earns - Star, Plowhorse, Puzzle or Dog - with a plain action for each, and the popularity threshold shown on the sheet rather than buried in a formula
  - Price History and Price Trends: log what you were invoiced and see which items moved, by how much, and what that did to each drink
  - Snapshots and Snapshot Compare: save a point-in-time record of your costs and prices, then compare any two periods. Saved by hand, on purpose - see the note below
  - Pricing Scenarios and Scenario Analysis: model a supplier increase or a price change and see the effect before you commit. Clearly labeled as estimates and kept separate from your live costs
  - Dashboard: the period on one page
  - Holds 1,000 inventory items, 500 drinks and batch items, 4,000 recipe lines and 500 pours, plus 60 sales periods, 1,200 sales lines, 1,500 price history rows and 1,500 snapshot rows

EVERYTHING IN THE BASIC EDITION

  - Inventory with cost per ounce worked out for you, including case buying and draft loss
  - Shelf count with an ORDER flag when you drop below par
  - Cocktails, house batch items and straight pours, each with its own target
  - Drink Pricing: every cocktail and pour in one sortable list
  - Summary, Drink Cards, Cost Trace and Health Check
  - Bar units built in: fluid ounces, dashes, barspoons, mL, liters and gallons for kegs

ABOUT SNAPSHOTS

A spreadsheet cell holds either a formula, which recalculates, or a value that something wrote into it. With no macros, only you can write a fixed value - so saving a snapshot is a copy and a paste that you do, with the steps printed on the tab. Nothing captures one on a schedule, and the workbook does not pretend otherwise. What it does do is check every row you paste and tell you whether it really is fixed.

WHAT YOU NEED

  - Microsoft Excel 2016 or later (Windows or Mac), Microsoft 365, or a free Google account for Google Sheets
  - Designed for a desktop or laptop. It can be viewed on a phone, but entering data is easiest on a computer.
  - No macros, add-ons or subscriptions

WHAT THIS DOES NOT DO

  - No usage or variance tracking from one count to the next, waste logs or purchase orders
  - No keg yield tools
  - No POS import, and no labor cost per drink
  - Snapshots are saved by hand, not captured automatically
  - Scenario figures are estimates. Adopting a price is something you do yourself

PREFER IT DONE FOR YOU

The Done For You Bar Pour Cost Setup Service builds this Pro workbook from your own bottle costs and specs. Already bought a workbook? Use code SETUPCREDIT15 at checkout for $15 off the setup.

HOW DELIVERY WORKS This is an instant digital download. Nothing will be shipped. Your download link appears on screen and is sent to your email. Using Google Sheets? Open the PDF in your download and click Make a copy. The copy is saved to your own Google Drive.

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbook does arithmetic on the numbers you enter. It is not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com. If the file will not open, I will help you get it working.`,
	},
	{
		slug: "hourly-rate-calculator",
		name: "Freelance Rate & Pricing Calculator",
		difference: "Calculate your hourly floor, quote a project, and price a monthly retainer.",
		highlights: [
			{ label: "Minimum sustainable rate", value: "$98.04" },
			{ label: "Target hourly rate", value: "$113.12" },
			{ label: "Rounded client-facing rate", value: "$115.00" },
		],
		title:
			"Hourly Rate Calculator, Freelance Pricing Calculator and Retainer Pricing Spreadsheet, Excel and Google Sheets",
		price: 9.99,
		payhipKey: "7os3q",
		group: "services",
		summary: "Calculate your hourly floor, quote a project, and price a monthly retainer.",
		related: [],
		deliveryNote: WORKBOOK_NOTE,
		alts: [
			"Know the lowest rate you can afford to charge: the Rate Calculator tab showing a $98.04 minimum sustainable rate, a $113.12 target rate and a $115.00 rounded client-facing rate",
			"The Rate Calculator tab showing every figure and how it was worked out, from the revenue the month has to produce to the rounded rate",
			"The printable Rate Card: your hourly rates, revenue targets and retainer packages on one portrait page",
			"What you get: a worked example workbook for an invented freelancer, an empty starter workbook and Google Sheets instructions",
			"The Setup tab, where you fill in the shaded boxes once: what you want to earn, your billable hours, tax reserve and profit target",
			"The billable hours helper, which takes your working week and non-billable time and works out the hours left to bill and your utilization",
			"The current rate check, showing a $85.00 rate sitting $13.04 below the minimum and what a year at the target rate would come to",
			"The Project Pricer quoting two projects from hours, pass-through expenses and a buffer, with a minimum price, target quote and rounded quote",
			"The Retainer Pricer flagging two discounted packages whose effective hourly rate drops below the minimum",
		],
		description: `Work out the lowest hourly rate your business can afford to charge, and the rate you should be aiming for. Enter what you want to earn, the hours you can realistically bill and what it costs you to stay open each month. The workbook returns a minimum sustainable rate, a target rate, revenue targets, project quotes and retainer prices.

I built this after years of running business operations and bookkeeping, and after having to work out a defensible rate from a blank page.

WHAT YOU GET

  - Service Rate and Pricing Calculator, Freelancer edition (.xlsx)
  - Two copies: one filled with a worked example (an invented freelancer with income, billable hours, expenses, two projects and three retainers) and one empty starter file. Plus a Google Sheets version: a one-page PDF with Make a copy links, set up to warn you before you type over a calculated cell
  - A Start Here tab and a Worked Example tab built into the workbook

WHAT IT DOES

  - Setup: enter what you want to earn monthly or yearly, your tax reserve, your profit target and your monthly operating expenses
  - Billable hours helper: enter your working week and the hours that go on admin, marketing, proposals and bookkeeping, and it estimates the hours you can actually bill, with a utilization percentage
  - Rate Calculator: a minimum sustainable hourly rate, a target rate that includes profit, monthly and annual revenue targets, and a rounded rate for quoting
  - Current rate gap: enter what you charge today and see the difference against your floor and your target, per hour and across a year
  - Project Pricer: twelve rows for hours, pass-through expenses and an optional buffer, returning a minimum price, a target quote, a rounded quote and the hourly rate the quote really pays
  - Retainer Pricer: eight package rows with a suggested monthly price, room for the price you actually intend to charge, and a flag the moment the effective hourly rate drops below your minimum
  - Rate Card: one printable portrait page with your rates, your revenue targets and your packages
  - Worked Example: the whole thing filled in and locked, with the arithmetic shown step by step
  - An input check that names the one thing that needs fixing, in plain language, before any rate is shown

WHO IT IS FOR

  - Virtual assistants, bookkeepers, designers, copywriters, photographers, consultants, coaches, editors and developers
  - Anyone selling their own time who needs a rate they can defend
  - It does not assume a particular service, so it works the same whether you bill by the hour, by the project or by the month

WHAT YOU NEED

  - Microsoft Excel 2016 or later (Windows or Mac), Microsoft 365, or a free Google account for Google Sheets
  - Designed for a desktop or laptop. It can be viewed on a phone, but entering data is easiest on a computer.
  - No macros, add-ons or subscriptions

WHAT THIS DOES NOT DO

  - No tax calculation. The tax reserve is a percentage you choose, not a figure worked out from your filing status, deductions or self-employment tax
  - No market rate benchmark. It works out what your own business needs to earn, not what anyone else charges
  - No invoicing, time tracking, expense receipts or bookkeeping
  - No proposals or contracts, and no payment collection

HOW DELIVERY WORKS This is an instant digital download. Nothing will be shipped. Your download link appears on screen and is sent to your email. Using Google Sheets? Open the PDF in your download and click Make a copy. The copy is saved to your own Google Drive.

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbook does arithmetic on the numbers you enter. It is not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com. If the file will not open, I will help you get it working.`,
	},
	{
		slug: "food-cost-setup",
		name: "Food Cost Workbook Setup",
		difference: "Pro workbook included. Up to 40 recipes and 150 ingredients, delivered within five business days of complete information.",
		scope: [
			"The Pro workbook is included. You do not need to buy it separately.",
			"Up to 40 recipes and 150 ingredients.",
			"Your intake guide arrives by email right after payment.",
			"I deliver the completed workbook within five business days of receiving complete information, with a short note flagging any missing costs and any dishes above your cost target.",
			"One round of questions from me if something is missing. For a larger menu, email me for a quote.",
		],
		title: "Done For You Food Cost Setup Service, Custom Recipe Costing and Menu Pricing Built From Your Menu",
		price: 150,
		payhipKey: "eC2n7",
		group: "setup",
		summary: "Send me your menu. Get it back costed.",
		related: ["food-cost-calculator", "food-cost-calculator-pro"],
		deliveryNote: SETUP_NOTE,
		alts: [
			"Send me your menu, get it costed: five business days turnaround, covers up to 40 recipes, and you receive a completed Pro workbook plus cost notes",
			"The workbook is the easy part; getting your numbers into it is not. This is the version where the template does not sit empty",
			"What you send me: your ingredient costs, your recipes with quantities, and anything else that affects the numbers",
			"You get the Pro edition, not a stripped-down version: the Menu Engineering tab ranking dishes by what they bring in",
			"The Menu Pricing tab showing cost per portion, food cost percentage and a suggested price for every dish",
			"How it works: order and email your costs and recipes to hello@methodandmeasure.com, I build it, and you get back a completed Pro workbook with cost notes. Up to 40 recipes and 150 ingredients, in Excel and Google Sheets",
			"Built for restaurants, cafes, food trucks, bakeries and caterers",
		],
		description: `Send me your menu. Get it back costed.

You send your ingredient costs and your recipes. I build the Food Costing and Menu Pricing Workbook around them and send it back ready to use, with a short note flagging any missing costs and any items above your cost target.

Introductory pricing for the first 10 setups.

Built by someone who has run restaurant and bar operations and costed menus the hard way.

WHAT YOU SEND ME

- Your ingredient costs. Receipts, invoices or a spreadsheet, in whatever form you already have them
- Your recipes, with quantities, for every dish you want costed. These need to be accurate, because the costing is only as good as the recipe
- Anything else that affects the numbers: target food cost, portion sizes, how you price, waste you already know about

If something is missing I will come back to you once with a list of what I need. Anything beyond that round is quoted separately.

WHAT YOU GET BACK

- Your workbook, built and working. The Pro edition with your ingredients, your recipes and your prices already in it, not a blank template
- A short note flagging any missing costs and any dishes above the food cost target you give me
- Excel and a Google Sheets copy, plus the instruction PDF, so you can work wherever you already work

It is your working copy, yours to keep using and update. This is not a one-off report. You do not need to buy the workbook separately.

WHAT THE WORKBOOK DOES

- Ingredients: cost per usable gram, mL or item worked out for you, including trim loss
- Recipes: batch size, portion size, cooking yield and production waste, each counted once
- Menu Pricing: cost per portion, food cost %, contribution and a suggested price for every dish
- Menu Engineering: every dish placed by how much it sells against how much it earns
- Prime Cost: food cost plus a labor allowance, with what is left after overhead
- Price History and Price Trends, Snapshots, Pricing Scenarios and a period Dashboard
- Recipe Cards, Cost Trace and a Health Check tab that flags any cost that cannot be trusted

SCOPE

- Up to 40 recipes and 150 ingredients
- Five business days from the point I have everything I need
- One round of questions from me if something is missing
- Larger menus, multiple locations or a tool built for how your operation runs: email hello@methodandmeasure.com and I will quote it

HOW IT WORKS

1. Order. Your download is a one-page guide to what to send
2. Email your costs and recipes to hello@methodandmeasure.com in whatever form you have them
3. I build it, and come back once if anything is missing
4. You get the workbook and the note, five business days from complete information

WHAT YOU NEED

- Microsoft Excel 2016 or later, Microsoft 365, or a free Google account for Google Sheets
- Designed for a desktop or laptop
- No macros, add-ons or subscriptions

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbook does arithmetic on the numbers you provide, and the note is my reading of those numbers. It is not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com before you order if you are not sure whether your menu fits the scope. I answer every message.`,
	},
	{
		slug: "bar-pour-cost-setup",
		name: "Bar Pour Cost Workbook Setup",
		difference: "Pro workbook included. Up to 40 drinks and 150 inventory items, delivered within five business days of complete information.",
		scope: [
			"The Pro workbook is included. You do not need to buy it separately.",
			"Up to 40 drinks and 150 inventory items.",
			"Your intake guide arrives by email right after payment.",
			"I deliver the completed workbook within five business days of receiving complete information, with a short note flagging any missing costs and any drinks above your pour cost target.",
			"One round of questions from me if something is missing. For a larger program, email me for a quote.",
		],
		title: "Done For You Bar Pour Cost Setup Service, Custom Cocktail Costing and Drink Pricing Built From Your Bar",
		price: 150,
		payhipKey: "OsI4r",
		group: "setup",
		summary: "Send me your bar. Get it back costed.",
		related: ["bar-pour-cost-calculator", "cocktail-batch-builder-pro"],
		deliveryNote: SETUP_NOTE,
		alts: [
			"Send me your bar, get it costed: five business days turnaround, covers up to 40 drinks, and you receive a completed Pro workbook plus cost notes",
			"You know your pour cost is off but not which drink is doing it. Finding out means costing every spec against every bottle price",
			"What you send me: your bottle and keg costs, your drink specs with quantities, and anything else that affects the numbers",
			"You get the Pro edition, not a stripped-down version, including the Drink Batch Builder scaling a cocktail for service",
			"The Drink Pricing tab showing cost per drink, pour cost percentage and a suggested price for every pour",
			"How it works: order and email your bottle costs and specs to hello@methodandmeasure.com, I build it, and you get back a completed Pro workbook with cost notes. Up to 40 drinks and 150 inventory items, in Excel and Google Sheets",
			"Built for cocktail bars, restaurants, pubs and taprooms, bar managers and beverage directors",
		],
		description: `Send me your bar. Get it back costed.

You send your bottle and keg costs and your drink specs. I build the Bar Pour Cost and Cocktail Costing Workbook around them and send it back ready to use, with a short note flagging any missing costs and any items above your cost target.

Introductory pricing for the first 10 setups.

Built by someone who has run restaurant and bar operations and costed a drink menu the hard way.

WHAT YOU SEND ME

- Your bottle and keg costs. Invoices, order guides or a spreadsheet, in whatever form you already have them
- Your drink specs, with quantities, for every cocktail and pour you want costed. These need to be accurate, because the costing is only as good as the spec
- Anything else that affects the numbers: target pour cost, glassware and pour sizes, house batches and syrups, how you price, draft loss you already know about

If something is missing I will come back to you once with a list of what I need. Anything beyond that round is quoted separately.

WHAT YOU GET BACK

- Your workbook, built and working. The Pro edition with your inventory, your cocktails and your pours already in it, not a blank template
- A short note flagging any missing costs and any drinks above the pour cost target you give me
- Excel and a Google Sheets copy, plus the instruction PDF, so you can work wherever you already work

It is your working copy, yours to keep using and update. This is not a one-off report. You do not need to buy the workbook separately.

WHAT THE WORKBOOK DOES

- Inventory: cost per ounce worked out for you, including case buying and draft loss
- Shelf count with an ORDER flag when you drop below par
- Cocktails, house batch items and straight pours, each with its own target
- Drink Pricing: cost per drink, pour cost % and a suggested price for every cocktail, shot, glass of wine and pint
- Drink Batch Builder: scale any cocktail for service, with dilution stated before and after, and a Batch Prep Card for the bench
- Menu Engineering: every drink placed by how much it sells against how much it earns
- Price History and Price Trends, Snapshots, Pricing Scenarios and a period Dashboard
- Drink Cards, Cost Trace and a Health Check tab that flags any cost that cannot be trusted

SCOPE

- Up to 40 drinks and 150 inventory items
- Five business days from the point I have everything I need
- One round of questions from me if something is missing
- Larger programs, multiple bars or a tool built for how your operation runs: email hello@methodandmeasure.com and I will quote it

HOW IT WORKS

1. Order. Your download is a one-page guide to what to send
2. Email your bottle costs and specs to hello@methodandmeasure.com in whatever form you have them
3. I build it, and come back once if anything is missing
4. You get the workbook and the note, five business days from complete information

WHAT YOU NEED

- Microsoft Excel 2016 or later, Microsoft 365, or a free Google account for Google Sheets
- Designed for a desktop or laptop
- No macros, add-ons or subscriptions

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbook does arithmetic on the numbers you provide, and the note is my reading of those numbers. It is not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com before you order if you are not sure whether your bar fits the scope. I answer every message.`,
	},
];

// ------------------------------------------------------------------ bundles
// Two workbooks bought together, same edition only (Food Basic with Bar Basic, Food Pro with Bar Pro).
// Photos 03 onward are the component workbooks' own listing photos, so their alt text is reused.
function altOf(slug: string, photo: number): string {
	return getProduct(slug).alts[photo - 1];
}

const BUNDLE_NOTE = "Secure checkout. No account needed. Both workbooks arrive by email right after payment, in one download.";

products.push(
	{
		slug: "food-and-bar-costing-bundle",
		name: "Food and Bar Costing Bundle — Basic",
		difference: "Both Basic workbooks, food and bar, for $11.99 instead of $15.98 bought separately.",
		highlights: [
			{ label: "Clam chowder, per portion", value: "$2.01" },
			{ label: "Margarita, per drink", value: "$3.37" },
			{ label: "Bought separately", value: "$15.98" },
		],
		title:
			"Food Cost and Bar Pour Cost Calculator Bundle, Recipe Costing and Cocktail Pricing Spreadsheets, Excel and Google Sheets",
		price: 11.99,
		payhipKey: "qDWBS",
		group: "bundle",
		summary: "Cost every dish and every drink, with both Basic workbooks in one download.",
		related: ["food-cost-calculator", "bar-pour-cost-calculator"],
		deliveryNote: BUNDLE_NOTE,
		alts: [
			"Cost the menu and the bar: the Food and Bar Costing Basic bundle, with the Menu Pricing tab from the food workbook above the Drink Pricing tab from the bar workbook",
			"What you get: the food and bar Basic workbooks, each as a worked example and an empty starter, plus Google Sheets instructions for both",
			altOf("food-cost-calculator", 4),
			altOf("food-cost-calculator", 6),
			altOf("food-cost-calculator", 7),
			altOf("bar-pour-cost-calculator", 5),
			altOf("bar-pour-cost-calculator", 6),
			altOf("bar-pour-cost-calculator", 7),
			altOf("food-cost-calculator", 8),
		],
		description: `Cost every dish and every drink you sell. This bundle is the Food Costing Basic and Bar Costing Basic workbooks together, in one download, for $11.99 instead of $15.98.

WHAT YOU GET

  - Food Costing and Menu Pricing Workbook, Basic edition (.xlsx), as a worked example and an empty starter file
  - Bar Pour Cost and Cocktail Costing Workbook, Basic edition (.xlsx), as a worked example and an empty starter file
  - Google Sheets instructions for each workbook: a one-page PDF with Make a copy links
  - Step-by-step Start Here and Instructions tabs built into every workbook

THE FOOD WORKBOOK

  - Ingredients: type what you pay and the pack size; cost per usable gram, mL or item is worked out for you, including trim loss
  - Recipes: batch size, portion size, cooking yield and production waste, each counted once
  - Menu Pricing: food cost per portion, food cost % and a suggested price for every dish
  - Recipe Cards, Cost Trace and a Health Check tab

THE BAR WORKBOOK

  - Inventory: cost per ounce worked out from what you pay, with a shelf count and an ORDER flag below par
  - Cocktails and house batch items: cost per drink including garnish, pour cost % and a suggested price
  - Pours: shots, wine by the glass or bottle, draft pints and bottled beer, each with its own target
  - Drink Pricing, Summary, Drink Cards, Cost Trace and a Health Check tab

The full detail for each workbook is on its own page in the shop.

WHAT YOU NEED

  - Microsoft Excel 2016 or later (Windows or Mac), Microsoft 365, or a free Google account for Google Sheets
  - Designed for a desktop or laptop
  - No macros, add-ons or subscriptions

PREFER IT DONE FOR YOU

The done-for-you setups build a completed Pro workbook from your own costs and recipes or bottle costs and specs. Already bought a workbook? Use code SETUPCREDIT15 at checkout for $15 off a setup.

HOW DELIVERY WORKS This is an instant digital download. Nothing will be shipped. Your download link appears on screen and is sent to your email. Both workbooks are in one zip file, each in its own folder. Using Google Sheets? Open the PDF in each folder and click Make a copy.

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbooks do arithmetic on the numbers you enter. They are not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com. If a file will not open, I will help you get it working.`,
	},
	{
		slug: "food-and-bar-costing-pro-bundle",
		name: "Food and Bar Costing Bundle — Pro",
		difference: "Both Pro workbooks, food and bar, for $22.99 instead of $29.98 bought separately.",
		highlights: [
			{ label: "Braised beef chuck", value: "Star" },
			{ label: "Moscow Mule batch of 12", value: "$16.84" },
			{ label: "Bought separately", value: "$29.98" },
		],
		title:
			"Menu Engineering and Cocktail Batch Builder PRO Bundle, Food Cost and Bar Pour Cost Spreadsheets, Excel and Google Sheets",
		price: 22.99,
		payhipKey: "ivuUz",
		group: "bundle",
		summary: "Cost the whole menu and the whole bar, then see which dishes and drinks carry it.",
		related: ["food-cost-calculator-pro", "cocktail-batch-builder-pro"],
		deliveryNote: BUNDLE_NOTE,
		alts: [
			"Cost it all, then see what sells: the Food and Bar Costing Pro bundle, with the Menu Engineering tab from the food workbook beside the Batch Builder from the bar workbook",
			"What you get: the food and bar Pro workbooks, each as a worked example and an empty starter, plus Google Sheets instructions for both",
			altOf("food-cost-calculator-pro", 2),
			altOf("food-cost-calculator-pro", 4),
			altOf("food-cost-calculator-pro", 8),
			altOf("cocktail-batch-builder-pro", 2),
			altOf("cocktail-batch-builder-pro", 3),
			altOf("cocktail-batch-builder-pro", 4),
			altOf("cocktail-batch-builder-pro", 8),
		],
		description: `Cost the whole menu and the whole bar, then see which dishes and drinks are carrying it. This bundle is the Food Costing Pro and Bar Costing Pro workbooks together, in one download, for $22.99 instead of $29.98.

WHAT YOU GET

  - Menu Engineering and Food Cost Calculator, Pro edition (.xlsx), as a worked example and an empty starter file
  - Cocktail Batch Builder and Bar Pour Cost Calculator, Pro edition (.xlsx), as a worked example and an empty starter file
  - Google Sheets instructions for each workbook: a one-page PDF with Make a copy links
  - Step-by-step Start Here and Instructions tabs built into every workbook

THE FOOD WORKBOOK

  - Everything in Food Costing Basic: ingredients, recipes, menu pricing, recipe cards and a Health Check
  - Menu Engineering: every dish placed by how much it sells against how much it earns
  - Prime Cost: food cost plus a labor allowance for every dish, and what is left after overhead
  - Sales Lines, Price Trends, Snapshots, Pricing Scenarios and a period Dashboard

THE BAR WORKBOOK

  - Everything in Bar Costing Basic: inventory, cocktails, pours, drink pricing, drink cards and a Health Check
  - Drink Batch Builder: scale any cocktail for service, with dilution stated before and after, and a Batch Prep Card
  - Menu Engineering: every drink placed by how much it sells against how much it earns
  - Price History and Price Trends, Snapshots, Pricing Scenarios and a period Dashboard

The full detail for each workbook is on its own page in the shop.

WHAT YOU NEED

  - Microsoft Excel 2016 or later (Windows or Mac), Microsoft 365, or a free Google account for Google Sheets
  - Designed for a desktop or laptop
  - No macros, add-ons or subscriptions

PREFER IT DONE FOR YOU

The done-for-you setups build these Pro workbooks from your own costs and recipes or bottle costs and specs. Already bought a workbook? Use code SETUPCREDIT15 at checkout for $15 off a setup.

HOW DELIVERY WORKS This is an instant digital download. Nothing will be shipped. Your download link appears on screen and is sent to your email. Both workbooks are in one zip file, each in its own folder. Using Google Sheets? Open the PDF in each folder and click Make a copy.

LICENSE For use in one business. Not for resale, sharing or redistribution.

The workbooks do arithmetic on the numbers you enter. They are not financial, tax or business advice.

QUESTIONS Email hello@methodandmeasure.com. If a file will not open, I will help you get it working.`,
	},
);

export const shopGroups: { key: Product["group"]; title: string }[] = [
	{ key: "food", title: "Food costing" },
	{ key: "bar", title: "Bar costing" },
	{ key: "bundle", title: "Food and bar together" },
	{ key: "services", title: "Pricing your services" },
	{ key: "setup", title: "Done for you" },
];

export function getProduct(slug: string): Product {
	const product = products.find((p) => p.slug === slug);
	if (!product) throw new Error(`Unknown product slug: ${slug}`);
	return product;
}

/** Listing photos for a product, in display order, paired with their alt text. */
export function getImages(product: Product): ProductImage[] {
	const prefix = `../images/products/${product.slug}/`;
	const files = Object.keys(photoFiles)
		.filter((path) => path.startsWith(prefix))
		.sort();
	if (files.length !== product.alts.length) {
		throw new Error(`${product.slug}: ${files.length} photos but ${product.alts.length} alt texts`);
	}
	return files.map((path, i) => ({ src: photoFiles[path].default, alt: product.alts[i] }));
}

/** "$7.99", or "$150" for whole-dollar prices. */
export function formatPrice(price: number): string {
	return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}
