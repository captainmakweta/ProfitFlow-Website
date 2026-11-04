// Generated from the ProfitFlow app's in-app Help Center (English), reviewed 2026-11-05.
// Source: lib/data/help_center_guides.dart and help_center_faqs.dart (read-only).
// Update this file whenever the app's behaviour changes.

export type HelpGuide = { id: string; category: string; title: string; what: string; who: string; before: string; steps: string[]; next: string; mistakes: string; tip: string };
export type HelpFaq = { id: string; category: string; question: string; answer: string };

export const helpGuides: HelpGuide[] = [
  {
    "id": "guide_getting_started",
    "category": "getting-started",
    "title": "Getting started with ProfitFlow",
    "what": "Registers your business and creates your ProfitFlow account.",
    "who": "Anyone setting up ProfitFlow for their business for the first time.",
    "before": "Have your business name and a working phone number ready.",
    "steps": [
      "Open ProfitFlow and tap Register Business.",
      "Enter your name, phone number, and email address.",
      "Enter your business name.",
      "Choose your business type (for example, Retail).",
      "Enter your business location — country, region, and city.",
      "Create a password for your account.",
      "Review your details and tap Create My Account."
    ],
    "next": "Your business workspace is ready immediately, with a 14-day free trial already active. You land on your Dashboard.",
    "mistakes": "Entering a phone number you don't have access to — you may need it later to recover your account.",
    "tip": "You can edit your business details anytime from More → Settings."
  },
  {
    "id": "guide_dashboard",
    "category": "getting-started",
    "title": "Understanding your Dashboard",
    "what": "Gives you an at-a-glance view of how your business is doing today.",
    "who": "Every ProfitFlow user.",
    "before": "Nothing — the Dashboard is the first screen you see after signing in.",
    "steps": [
      "Look at Sales and Profit to see how much you sold and earned for the selected period.",
      "Check Inventory Health to see the overall state of your stock.",
      "Check Pending Payments to see how much credit is still unpaid.",
      "Tap Today at the top to change the date or date range.",
      "Use Quick Actions to jump straight into a new sale, product, expense, or customer."
    ],
    "next": "Nothing to confirm — the Dashboard simply reflects your business's real, live data.",
    "mistakes": "Assuming numbers are for \"all time\" when a specific date range is selected — check the date shown at the top.",
    "tip": "A Low Stock banner appears on the Dashboard whenever a product needs restocking."
  },
  {
    "id": "guide_add_product",
    "category": "inventory",
    "title": "Adding your first product",
    "what": "Adds a product to your inventory so it can be sold and its stock tracked.",
    "who": "Owners and employees with inventory permission.",
    "before": "Know the product's buying price, selling price, and how much stock you currently have.",
    "steps": [
      "Open Inventory.",
      "Tap Add Product.",
      "Enter the product name.",
      "Enter the buying price and selling price.",
      "Enter the opening stock quantity.",
      "Add a photo if you have one (optional).",
      "Check the details, then tap Save."
    ],
    "next": "Your product appears in Inventory and can now be selected when making a sale.",
    "mistakes": "Entering the selling price in the Buying Price field by mistake — this makes your profit margin show as 0%.",
    "tip": "Set a Low Stock Alert Level so ProfitFlow warns you before you run out."
  },
  {
    "id": "guide_credit_sale",
    "category": "sales",
    "title": "Making a Credit sale",
    "what": "Sells products to a customer who will pay later, and records what they owe.",
    "who": "Owners and employees with permission to create sales.",
    "before": "Know the customer's name and phone number.",
    "steps": [
      "Open Sales and tap New Sale.",
      "Add the products the customer is buying.",
      "Tap Checkout.",
      "Select Credit as the payment method.",
      "Enter the customer's name and phone number.",
      "Tap Complete Sale."
    ],
    "next": "The sale is recorded, the customer's outstanding balance updates, and the order appears on both the customer's Debt and Orders tabs.",
    "mistakes": "Misspelling the customer's name differently on a later sale, which creates a second customer profile instead of adding to the same one — use Select Customer to pick an existing customer whenever possible.",
    "tip": "You can clear part or all of a customer's debt anytime from the sale itself, or from their Debt tab, using Record Payment."
  },
  {
    "id": "guide_record_payment",
    "category": "customers",
    "title": "Recording a customer payment",
    "what": "Reduces (or clears) how much a customer owes after they pay back some or all of a Credit or Wekeza sale.",
    "who": "Owners and employees with customer management permission.",
    "before": "Know how much the customer is paying and by what method.",
    "steps": [
      "Open Customers and select the customer, or open the sale directly from Sales.",
      "Open the Debt tab if you started from Customers.",
      "Tap Record Payment on the unpaid invoice.",
      "Enter the amount being paid.",
      "Choose the payment method.",
      "Tap Record Payment to confirm."
    ],
    "next": "The remaining balance updates immediately everywhere it's shown — the Debt tab, the customer's profile, and the sale itself.",
    "mistakes": "Entering an amount larger than the remaining balance — ProfitFlow will not accept a payment bigger than what's actually owed on that order.",
    "tip": "You can record a partial payment more than once until the balance reaches zero."
  },
  {
    "id": "guide_add_supplier",
    "category": "suppliers",
    "title": "Adding a supplier",
    "what": "Keeps track of the businesses and people you buy stock from.",
    "who": "Owners and employees with supplier management permission.",
    "before": "Have the supplier's name and contact details ready.",
    "steps": [
      "Open Suppliers.",
      "Tap Add Supplier.",
      "Enter the supplier's name and contact details.",
      "Tap Save."
    ],
    "next": "The supplier appears in your Suppliers list for future reference.",
    "mistakes": "Leaving contact details blank, making it harder to reach the supplier later.",
    "tip": "Keep supplier names consistent so you can find them quickly later."
  },
  {
    "id": "guide_record_expense",
    "category": "expenses",
    "title": "Recording an expense",
    "what": "Records money your business spent, so it's reflected in your profit.",
    "who": "Owners and employees with expense management permission.",
    "before": "Know the amount and what the expense was for.",
    "steps": [
      "Open More, or tap Add Expense on the Dashboard's Quick Actions.",
      "Enter the amount.",
      "Choose a category and add a short description.",
      "Tap Save."
    ],
    "next": "The expense is subtracted from your profit and appears in your expense history and Reports.",
    "mistakes": "Forgetting to record small, recurring expenses — they add up and make your profit look higher than it really is.",
    "tip": "Record expenses as soon as they happen so you never forget one."
  },
  {
    "id": "guide_add_employee",
    "category": "employees",
    "title": "Adding an employee",
    "what": "Gives a staff member their own sign-in so they can use ProfitFlow with the access you decide.",
    "who": "Owners only.",
    "before": "Know the employee's name, phone number, and which role fits their job.",
    "steps": [
      "Open More, then Employees.",
      "Tap Add Employee.",
      "Enter their name and phone number.",
      "Choose a role: Manager, Cashier, Storekeeper, or Salesperson.",
      "Review the permissions set for that role, and adjust them if needed.",
      "Tap Save."
    ],
    "next": "The employee can sign in on their own device using the phone number and PIN set up for them.",
    "mistakes": "Giving every employee the same role regardless of their job — choose the role that actually matches what they do, then fine-tune permissions only if needed.",
    "tip": "You can deactivate an employee later from the same Employees list without deleting their history."
  },
  {
    "id": "guide_subscription",
    "category": "subscriptions",
    "title": "Subscribing to a plan",
    "what": "Activates a paid plan so your account keeps working after your free trial or current plan ends.",
    "who": "Owners only.",
    "before": "Decide which plan fits your business, and have your payment method ready.",
    "steps": [
      "Open More.",
      "Tap your plan card at the top.",
      "Compare the available plans.",
      "Tap the plan you want.",
      "Follow the on-screen steps to complete payment."
    ],
    "next": "Once payment is confirmed, your plan activates automatically and your plan card shows the new plan and renewal date.",
    "mistakes": "Closing the app immediately after paying, before the confirmation screen appears — wait for ProfitFlow to confirm the payment.",
    "tip": "If a payment fails, you can try again immediately from the same screen."
  },
  {
    "id": "guide_support",
    "category": "help-and-support",
    "title": "Contacting support",
    "what": "Sends your question or problem directly to the ProfitFlow support team as a ticket you can track.",
    "who": "Every ProfitFlow user.",
    "before": "Have a clear, short description of the problem ready.",
    "steps": [
      "Open More, then Contact Support.",
      "Choose a category and describe your issue.",
      "Submit the ticket.",
      "Check back for a reply, and reply yourself from the same ticket if support asks for more information."
    ],
    "next": "You can track your ticket's status, and reopen it later if the same issue comes back.",
    "mistakes": "Describing the problem too vaguely — include what you were doing when it happened.",
    "tip": "You don't need to create a new ticket for a follow-up — reply on the existing one."
  }
];

export const helpFaqs: HelpFaq[] = [
  {
    "id": "gs_what_is_profitflow",
    "category": "getting-started",
    "question": "What is ProfitFlow?",
    "answer": "ProfitFlow is a business management app for shops and wholesale businesses. It helps you record sales, track inventory, manage customers and their debts, track expenses, and see reports — all from your phone or computer."
  },
  {
    "id": "gs_who_is_it_for",
    "category": "getting-started",
    "question": "Who is ProfitFlow for?",
    "answer": "ProfitFlow is built for shop owners, wholesale businesses, and anyone selling products who wants to track stock, sales, and customer debts without paperwork. You don't need any technical or accounting experience to use it."
  },
  {
    "id": "gs_get_started",
    "category": "getting-started",
    "question": "How do I get started?",
    "answer": "When you first open ProfitFlow, register your business by entering your name, phone number, business name, business type, and location. Then create a password to secure your account. Your business workspace is ready as soon as you finish these steps, and a free trial starts automatically."
  },
  {
    "id": "gs_free_trial",
    "category": "getting-started",
    "question": "How does the free trial work?",
    "answer": "Every new business gets a 14-day free trial with full access to ProfitFlow's features. You can see how many days are left on your plan card in the More section. You don't need to enter payment details to start the trial."
  },
  {
    "id": "gs_choose_subscription",
    "category": "getting-started",
    "question": "How do I choose a subscription plan?",
    "answer": "Open More, then tap your plan card at the top (or Subscription). You'll see the available plans — compare them and tap the one that fits your business, then follow the on-screen steps to pay."
  },
  {
    "id": "gs_subscription_expires",
    "category": "getting-started",
    "question": "What happens when my subscription expires?",
    "answer": "When your trial or subscription period ends without a new payment, your account becomes locked until you subscribe again. Your data is not deleted — subscribing again restores full access immediately."
  },
  {
    "id": "bs_edit_business_info",
    "category": "business-setup",
    "question": "How do I edit my business information?",
    "answer": "Open More, then Settings. From there you can update your business name, logo, location, and other business details."
  },
  {
    "id": "bs_branches",
    "category": "business-setup",
    "question": "What is a branch, and how do I use one?",
    "answer": "A branch represents one physical shop or store location. Every business starts with a Main Branch. Sales, products, and stock movements are all recorded against the branch you're currently working in, which is shown at the top of the New Sale screen."
  },
  {
    "id": "inv_add_product",
    "category": "inventory",
    "question": "How do I add a product?",
    "answer": "Open Inventory, tap Add Product, enter the product name, buying price, selling price, and opening stock quantity, then tap Save."
  },
  {
    "id": "inv_add_image",
    "category": "inventory",
    "question": "How do I add a photo to a product?",
    "answer": "When adding or editing a product, tap Add Photo and choose or take a picture. The photo is uploaded so every device signed into your business sees the same image — not just the phone that took it."
  },
  {
    "id": "inv_stock_after_sale",
    "category": "inventory",
    "question": "How does stock change after a sale?",
    "answer": "When you complete a sale, ProfitFlow automatically reduces the stock quantity of every product sold by the quantity in that sale. You never need to update stock manually after a sale."
  },
  {
    "id": "inv_low_stock",
    "category": "inventory",
    "question": "What does \"Low Stock\" mean?",
    "answer": "Every product has a Low Stock Alert Level you set when adding it. When the remaining quantity falls to or below that level, Inventory flags the product as Low Stock so you know to restock soon."
  },
  {
    "id": "inv_search_products",
    "category": "inventory",
    "question": "How do I search for a product?",
    "answer": "Open Inventory and use the search bar at the top — you can search by product name or SKU/barcode."
  },
  {
    "id": "inv_bulk_import",
    "category": "inventory",
    "question": "Can I add many products at once?",
    "answer": "Yes. Open Inventory, then use Bulk Stock Import to add or update many products at once instead of one at a time."
  },
  {
    "id": "sale_make_sale",
    "category": "sales",
    "question": "How do I make a sale?",
    "answer": "Open Sales and tap New Sale, or use Quick Sell on the Dashboard. Add products to the cart, choose a payment method (Cash, Mobile Money, Bank Transfer, Credit, or Wekeza), then tap Complete Sale."
  },
  {
    "id": "sale_credit",
    "category": "sales",
    "question": "What is a Credit sale?",
    "answer": "A Credit sale is when a customer takes products now and pays later. Choose Credit as the payment method, enter the customer's name and phone, and the unpaid amount becomes that customer's outstanding balance, visible on their Debt tab."
  },
  {
    "id": "sale_view_previous",
    "category": "sales",
    "question": "Can I view previous sales?",
    "answer": "Yes. Open Sales to see Recent Sales, or tap the calendar icon to choose a different date. Tap any sale to see its full receipt, items, and payment details."
  },
  {
    "id": "sale_refund_void",
    "category": "sales",
    "question": "Can I correct or cancel a sale after completing it?",
    "answer": "Yes, if your account has permission. Open the sale from Sales, then use Refund to reverse specific items, or Delete to void the entire sale with a reason. If you don't see these buttons, your account may not have permission to use them."
  },
  {
    "id": "sale_record_payment",
    "category": "sales",
    "question": "How do I clear a customer's debt from a sale?",
    "answer": "Open the sale from Sales, or the customer's Debt tab from Customers. Tap Record Payment, enter the amount and payment method, then confirm. The balance updates immediately."
  },
  {
    "id": "sale_profit",
    "category": "sales",
    "question": "How does ProfitFlow calculate profit?",
    "answer": "Profit is the difference between what a product sold for and its buying price, added up across your sales, then reduced by your recorded expenses. You can see this on the Dashboard and in Reports."
  },
  {
    "id": "cust_add",
    "category": "customers",
    "question": "How do I add a customer?",
    "answer": "Open Customers and tap Add Customer, or add one directly while making a Credit/Wekeza sale by entering their name and phone."
  },
  {
    "id": "cust_outstanding_balance",
    "category": "customers",
    "question": "What does \"outstanding balance\" mean?",
    "answer": "Outstanding balance means the amount a customer still owes your business from Credit or Wekeza sales. You can see each customer's balance in Customers, and the exact unpaid orders under their Debt tab."
  },
  {
    "id": "cust_wekeza",
    "category": "customers",
    "question": "What is Wekeza?",
    "answer": "Wekeza is an installment sale — a customer pays for a purchase in scheduled parts over time instead of all at once. You can track their installment plan and progress under the customer's Installment tab."
  },
  {
    "id": "cust_merge",
    "category": "customers",
    "question": "I created the same customer twice by accident. What do I do?",
    "answer": "Open the customer you want to keep, tap the menu icon, and use Merge Customer to combine their debt and order history into one profile."
  },
  {
    "id": "sup_add",
    "category": "suppliers",
    "question": "How do I add a supplier?",
    "answer": "Open Suppliers and tap Add Supplier, then enter their name and contact details."
  },
  {
    "id": "exp_record",
    "category": "expenses",
    "question": "How do I record an expense?",
    "answer": "Open More, then Add Expense (also available as a Quick Action on the Dashboard). Enter the amount, category, and a short description, then save."
  },
  {
    "id": "exp_affect_profit",
    "category": "expenses",
    "question": "How do expenses affect my profit?",
    "answer": "Every recorded expense is subtracted from your sales profit, so your Dashboard and Reports always reflect what you actually kept after both cost of goods and running costs."
  },
  {
    "id": "emp_add",
    "category": "employees",
    "question": "How do I add an employee?",
    "answer": "Open More, then Employees, and tap Add Employee. Choose a role (Manager, Cashier, Storekeeper, or Salesperson) — permissions are set automatically for that role, and you can adjust them."
  },
  {
    "id": "emp_roles",
    "category": "employees",
    "question": "What is the difference between employee roles?",
    "answer": "Owner has full access to everything, including the business's subscription and employee management. Manager, Cashier, Storekeeper, and Salesperson each get a different default set of permissions — for example, a Cashier typically can create sales but not delete them, while a Storekeeper focuses on inventory."
  },
  {
    "id": "emp_permissions",
    "category": "employees",
    "question": "Can I change what a specific employee can access?",
    "answer": "Yes. Open the employee from the Employees list to view and adjust their individual permissions beyond their role's defaults."
  },
  {
    "id": "rep_dashboard",
    "category": "reports",
    "question": "How do I read the Dashboard?",
    "answer": "The Dashboard shows Sales and Profit for the selected period, your Inventory Health, and Pending Payments (unpaid credit). Quick Actions below let you jump straight into a new sale, product, expense, or customer."
  },
  {
    "id": "rep_available_reports",
    "category": "reports",
    "question": "What reports are available?",
    "answer": "Open Reports (if your account has permission) to see detailed sales, profit, and expense breakdowns you can filter by date."
  },
  {
    "id": "tgt_track_progress",
    "category": "targets",
    "question": "What is Target Tracking on the Dashboard?",
    "answer": "Target Tracking shows your progress toward Monthly, Quarterly, and Annual sales goals as a ring — the more it fills, the closer you are to hitting your target for that period."
  },
  {
    "id": "sub_payment_methods",
    "category": "subscriptions",
    "question": "How do I know if my subscription payment succeeded?",
    "answer": "After paying, ProfitFlow checks the payment status and activates your plan automatically once it's confirmed. Your plan card in More updates to show the new plan and renewal date."
  },
  {
    "id": "sub_change_plan",
    "category": "subscriptions",
    "question": "How do I change my subscription plan?",
    "answer": "Open More, tap your plan card, then choose a different plan and follow the payment steps."
  },
  {
    "id": "acc_logout",
    "category": "account",
    "question": "How do I log out?",
    "answer": "Open More and scroll to Logout at the bottom of the Account section."
  },
  {
    "id": "acc_employee_login",
    "category": "account",
    "question": "How does an employee log in?",
    "answer": "An employee signs in on their own device using the phone number and PIN the owner set up for them when adding them as an employee."
  },
  {
    "id": "sup_contact",
    "category": "help-and-support",
    "question": "How do I contact ProfitFlow support?",
    "answer": "Open More, then Contact Support, and create a ticket describing your issue. You can track its status and reply from the same screen."
  },
  {
    "id": "sup_reopen",
    "category": "help-and-support",
    "question": "How do I reopen a resolved support ticket?",
    "answer": "Open the resolved ticket from your ticket list and tap Reopen if you still need help with the same issue."
  }
];
