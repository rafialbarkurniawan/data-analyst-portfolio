const projects = [
  {
    id: 1,
    title: "Financial Sample — Sales Dashboard",
    category: "Power BI",
    dataset: "Microsoft Financial Sample",
    source: "Microsoft sample dataset",
    license: "Verify the dataset's current redistribution terms.",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Fundamental sales and financial performance dashboard.",
    businessProblem:
      "Analyze sales and profitability across products, markets, and business segments.",
    objectives: [
      "Evaluate total profit, sales, and profit margin across products, markets, and business segments.",
      "Track temporal fluctuations across YearMonth (MMMM YYYY).",
    ],
    businessQuestions: [
      "Which country generates the highest profit?",
      "How do total profit, sales, and profit margin fluctuate over time?",
      "How do product and segment filters (such as Paseo, Canada, and 2014) affect performance?",
    ],
    process: [
      "Prepare and model data in Power BI using Power Query and DAX.",
      "Build executive summary visuals and interactive slicers.",
    ],
    insights: [
      "France records the highest profit among countries.",
      "Total profit, sales, and profit margin by YearMonth (MMMM YYYY) fluctuate significantly.",
      "Profit appears slightly low in the chart due to lack of profit margin in the Government part under Channel Partner.",
    ],
    limitations: [],
    repository: "https://github.com/rafialbarkurniawan/financial-performance-analysis",
    screenshots: [
      {
        src: "/images/projects/project-01/executive-summary.png",
        caption: "Executive Summary",
      },
    ],
  },
  {
    id: 2,
    title: "Bike Sharing Demand & Customer Behavior Analysis",
    category: "Power BI",
    dataset: "UCI Bike Sharing Dataset — day.csv",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Analysis of bike-sharing demand and customer behavior.",
    businessProblem:
      "Analyze total rentals by season, customer behavior, year trends, weather, and weekday or weekend.",
    objectives: [
      "Compare bike rental demand across 2011 and 2012.",
      "Break down rental volume by season, user segment, day type, and weather.",
    ],
    businessQuestions: [
      "How did bike rental demand change from 2011 to 2012?",
      "Which season and weather conditions record the highest rentals?",
      "How do registered and casual users compare across working days and weekends?",
    ],
    process: [
      "Transform data in Power Query and create DAX measures.",
      "Build executive summary visuals and slicers for interactive filtering.",
    ],
    insights: [
      "Bike rental demand increased significantly from 2011 to 2012.",
      "Summer records higher total bike rentals than other seasons in the dashboard view.",
      "Registered users account for 81.17% of rentals while casual users account for 18.83%.",
      "Usage is higher on weekdays than weekends, and peaks in clear/cloudy weather while dropping significantly in rain.",
    ],
    limitations: [],
    repository: "https://github.com/rafialbarkurniawan/bike-sharing-demand-analysis",
    screenshots: [
      {
        src: "/images/projects/project-02/bike-sharing.png",
        caption: "Bike Sharing",
      },
    ],
  },
  {
    id: 3,
    title: "Online Retail Sales & Transaction Analysis",
    category: "Power BI",
    dataset: "UCI Online Retail — Online Retail.xlsx",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Retail transaction analysis using sales and line-value metrics.",
    businessProblem:
      "Analyze Transaction Value by product, country, and YearMonth Trend.",
    objectives: [
      "Track monthly transaction trends across 2010–2011.",
      "Identify top-performing products, countries, and cancellation patterns.",
    ],
    businessQuestions: [
      "How did transaction trends evolve from December 2010 to December 2011?",
      "Which products and countries generate the highest transaction values?",
      "Which transactions and products show negative quantities (cancellations)?",
    ],
    process: [
      "Calculated column: LineValueGBP",
      "Build Power BI dashboard, DAX measures, and country/date slicers.",
    ],
    insights: [
      "Trends were generally volatile from December 2010 to May 2011, rose from August to November 2011, and dropped sharply at the end of December 2011.",
      "Dotcom Postage and Regency Cakestand 3 Tier each generated over £200,000, followed by three products up to £100,000.",
      "The United Kingdom accounted for the largest share at £8 million.",
      "Negative quantities represent cancellations (InvoiceNo starting with C), notably for Paper Craft, Little Birdie, and Medium Ceramic Top Storage Jar in December 2011.",
    ],
    limitations: [],
    repository: "https://github.com/rafialbarkurniawan/online-retail-powerbi-analysis",
    screenshots: [
      {
        src: "/images/projects/project-03/online-retail-summary.png",
        caption: "Online Retail Summary",
      },
    ],
  },
  {
    id: 4,
    title: "Olist Delivery Performance & Customer Satisfaction",
    category: "Power BI",
    dataset: "Brazilian E-Commerce Public Dataset by Olist",
    source: "Olist / Kaggle",
    license: "CC BY-NC-SA 4.0",
    tools: ["Power BI", "Power Query", "Data Modeling", "DAX"],
    status: "Completed",
    shortDescription: "E-commerce delivery performance and customer review analysis.",
    businessProblem: "Analyze Delivery Performance and Customer Satisfaction.",
    objectives: [
      "Measure overall and monthly late delivery rates.",
      "Compare review scores across delivered and non-delivered order statuses.",
    ],
    businessQuestions: [
      "What are the overall late delivery rate and average review score?",
      "Which months experience the highest late delivery rates?",
      "How do missing delivery timestamps and order statuses affect review scores?",
    ],
    process: [
      "One-to-many table relationships",
      "Power Query cleaning, DAX measures, and Late Delivery Details reporting.",
    ],
    insights: [
      "Across 99,441 total orders (96,478 delivered), the late delivery rate is 6.57% and average review score is 4.09.",
      "Monthly late delivery rates peak in March (~14.3%), February (~11.3%), and November (~10.5%), and are lowest in May (~3.7%) and June (~3.7%).",
      "Delivered orders average 4.16 review score, whereas non-delivered statuses score much lower (processing 1.33, unavailable 1.53, invoiced 1.69, canceled 1.80, shipped 2.06).",
      "2,965 orders cannot be categorized as On Time or Late due to missing order_delivered_customer_date (including 1,107 shipped orders).",
    ],
    limitations: [
      "Covers 2016-2018 Olist marketplace data.",
      "Missing distance, weather, and carrier variables.",
      "Correlation in review scores does not establish causation.",
    ],
    repository: "https://github.com/rafialbarkurniawan/delivery-performance-and-customer-satisfaction",
    screenshots: [
      {
        src: "/images/projects/project-04/delivery-performance-and-customer-satisfaction.png",
        caption: "Delivery Performance And Customer Satisfaction",
      },
    ],
  },
  {
    id: 5,
    title: "Economic Development Dashboard: GDP per Capita in Southeast Asia",
    category: "Power BI",
    dataset: "World Bank World Development Indicators",
    source: "World Bank Open Data",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Comparison of GDP per capita across Southeast Asian countries.",
    businessProblem: "Analyze Economic development ASEAN GDP per Capita.",
    objectives: [
      "Track GDP per capita PPP (constant 2021 international $) across 6 ASEAN countries.",
      "Compute YoY dollar changes and YoY percentage growth.",
    ],
    businessQuestions: [
      "Which country leads GDP per capita PPP and YoY dollar change?",
      "How do external shocks (such as 2008-2009 and 2020) affect growth trends?",
    ],
    process: [
      "Date Table",
      "Time Intelligence",
      "DAX measures: Country Average GDP per Capita, GDP per Capita PPP, Previous Year, YoY Change, YoY Growth %, Number of Countries.",
    ],
    insights: [
      "Singapore has the highest GDP per capita PPP across the series (~$69K in 2000 to >$141K in 2025, average ~$103K) and largest YoY dollar change (+$1,472.09), while Viet Nam posts the highest YoY percentage growth (3.14%).",
      "Overall country average GDP per capita is $28.68K and overall YoY growth is 1.57% across 6 ASEAN countries, with fluctuations around 2008-2009 and 2020.",
    ],
    limitations: [
      "GDP per capita is not income distribution, household income, or average wage.",
      "PPP does not capture full well-being; missing data must be treated as null/blank rather than zero, and latest-year coverage must be verified across countries.",
    ],
    repository: "https://github.com/rafialbarkurniawan/economic-development-ASEAN-GDP-per-Capita",
    screenshots: [
      {
        src: "/images/projects/project-05/economic-development-dashboard-ASEAN-GDP-per-Capita.png",
        caption: "Economic Development Dashboard ASEAN GDP Per Capita",
      },
    ],
  },
  {
    id: 6,
    title: "Bank Marketing Analysis",
    category: "Power BI",
    dataset: "UCI Bank Marketing — bank-full.csv",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Analysis of bank marketing campaign data.",
    businessProblem:
      "Analyze bank marketing campaign records and term-deposit subscription rates across customer segments, communication channels, campaign months, and prior campaign outcomes.",
    objectives: [
      "Measure overall subscription rate and segment-level conversion.",
      "Compare performance across contact channels, months, and previous campaign outcomes.",
    ],
    businessQuestions: [
      "Which customer segments have the highest and lowest subscription rates?",
      "How do communication channels, campaign months, and prior outcomes affect conversion?",
    ],
    process: [
      "CALCULATE",
      "Filter Context",
      "DAX measures: Total Campaign Records, Successful Subscriptions, Overall Subscription Rate, Subscription Rate.",
    ],
    insights: [
      "Across 45K total records and 5K successful subscriptions (11.70% overall rate), student (28.68%), retired (22.79%), unemployed (15.50%), and management (13.76%) convert highest, while blue-collar (7.27%), entrepreneur (8.27%), housemaid (8.79%), and services (8.88%) convert lowest.",
      "Cellular (~15%) outperforms telephone (~13%) and unknown (~4%); prior success (~65%) converts far above other (~16%), failure (~12%), and unknown (~9%), with monthly peaks in mar (~52%), dec (~47%), sep (~46%), and oct (~44%).",
    ],
    limitations: [
      "Current dashboard view does not display contact attempts (campaign) against outcomes.",
      "Portugal bank data (May 2008-November 2010), no unique customer ID, no campaign cost data for ROI, and correlation rather than causation.",
    ],
    repository: "https://github.com/rafialbarkurniawan/bank-marketing-campaign-performance-dashboard",
    screenshots: [
      {
        src: "/images/projects/project-06/bank-marketing-campaign-performance-dashboard.png",
        caption: "Bank Marketing Campaign Performance Dashboard",
      },
    ],
  },
  {
    id: 7,
    title: "UK Road Safety Analysis",
    category: "Power BI",
    dataset: "DfT STATS19 Collision Data",
    source: "UK Department for Transport",
    license: "Open Government Licence v3.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Exploration of road collision patterns and safety indicators.",
    businessProblem:
      "Summarize UK road collisions, severity distributions, road types, and urban vs. rural proportions from STATS19 (2025).",
    objectives: [
      "Track monthly collision volume and severity breakdown.",
      "Compare collision counts by road type and area severity proportions.",
    ],
    businessQuestions: [
      "Which months have higher or lower accident volumes?",
      "How are accidents distributed by severity and road type?",
      "Do severity proportions differ between urban and rural areas?",
    ],
    process: ["Aggregate STATS19 collision and casualty KPIs in Power BI."],
    insights: [
      "Main view shows 102K total collisions, 1K fatal collisions, 128K casualties, and 1.26 average casualties per collision.",
      "Collisions are lowest in February (~7.2K) and highest in November (just above 9K); Slight (~75K) dominates over Serious (~25K) and Fatal (~1K).",
      "Single carriageway has the highest volume (~75K); across area codes 1, 2, and 3, Serious shares rise from ~24% to ~29% and ~50%.",
    ],
    limitations: [
      "Covers Great Britain only (2025) and only police-reported injury accidents.",
      "Raw counts do not measure risk without exposure denominators; associations do not prove causation.",
    ],
    repository: "https://github.com/rafialbarkurniawan/dft-road-casualty-collision-2025-dashboard",
    screenshots: [
      {
        src: "/images/projects/project-07/uk-road-safety-dashboard.png",
        caption: "UK Road Safety Dashboard",
      },
    ],
  },
  {
    id: 8,
    title: "Student Performance Analysis",
    category: "Power BI",
    dataset: "UCI Student Performance — student-por.csv",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Exploration of student performance and related factors.",
    businessProblem:
      "Compare student academic records across Gabriel Pereira and Mousinho da Silveira in Portugal across final grades, absences, prior failures, and study time.",
    objectives: [
      "Summarize record counts, average final/first-period grades, and absences.",
      "Support drill-through inspection per school.",
    ],
    businessQuestions: [
      "How do final grades and absences differ between the two schools?",
      "How do study time buckets and previous failures relate to final grades?",
    ],
    process: [
      "Drill-through",
      "Create Study Time Label and Failure Category transformations and School/Study Time/sex slicers.",
    ],
    insights: [
      "Across 649 records, average final grade is 11.91 (Gabriel Pereira 12.58 across 423 records vs. Mousinho da Silveira 10.65 across 226 records).",
      "Higher weekly study time aligns with higher average grades, while more previous failures align with lower grades.",
      "Average absences are 3.66 overall (4.22 at Gabriel Pereira vs. 2.62 at Mousinho da Silveira).",
    ],
    limitations: [
      "Limited to two schools in Portugal; questionnaire/school records; no unique student ID; no causal proof; strong G1/G2/G3 correlation.",
    ],
    repository: "https://github.com/rafialbarkurniawan/student-performance-overview",
    screenshots: [
      {
        src: "/images/projects/project-08/student-performance-overview.png",
        caption: "Student Performance Overview",
      },
      {
        src: "/images/projects/project-08/gabriel-pereira-school-detail.png",
        caption: "Gabriel Pereira School Detail",
      },
      {
        src: "/images/projects/project-08/mousinho-da-silva-school-detail.png",
        caption: "Mousinho Da Silva School Detail",
      },
    ],
  },
  {
    id: 9,
    title: "E-commerce Conversion Dashboard",
    category: "Power BI",
    dataset: "UCI Online Shoppers Purchasing Intention",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Analysis of online shopping sessions and purchase intention.",
    businessProblem:
      "Analyze online shopping session behavior and conversion performance across visitor types, weekdays vs. weekends, months, and product-page engagement.",
    objectives: [
      "Measure session counts, purchase sessions, conversion rate, and product-page views.",
      "Cross-tabulate conversion rates by VisitorType and Weekend.",
    ],
    businessQuestions: [
      "How does conversion rate vary by VisitorType, Weekend, and Month?",
      "How does product-page engagement differ between purchasing and non-purchasing sessions?",
    ],
    process: [
      "Conditional Formatting",
      "Build KPI cards, bar/column charts, breakdown table, VisitorType x Weekend matrix, and hierarchy slicer.",
    ],
    insights: [
      "Overall conversion rate is 15.63% (12K sessions, 2K purchase sessions); New_Visitor converts at 24.93% vs. Returning_Visitor at 14.09%.",
      "Weekend conversion is 17.45% vs. 15.08% on weekdays, with Nov (~25.5%) highest and Feb (~1.5%-2%) lowest.",
      "Purchase sessions average 48.21 product pages viewed vs. 29.05 for non-purchase sessions.",
    ],
    limitations: [
      "Observational only (no causal claims); single-website scope; Month lacks full dates.",
      "Numeric categorical codes lack mapping documentation in the summary; PageValues is not an independent causal predictor.",
    ],
    repository: "https://github.com/rafialbarkurniawan/ecommerce-session-conversion-dashboard",
    screenshots: [
      {
        src: "/images/projects/project-09/e-commerce-conversion-dashboard.png",
        caption: "E Commerce Conversion Dashboard",
      },
    ],
  },
  {
    id: 10,
    title: "Seoul Bike Sharing — Hourly Demand & Operational Dashboard",
    category: "Power BI",
    dataset: "UCI Seoul Bike Sharing Demand",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Hourly bike-sharing demand and operational dashboard.",
    businessProblem:
      "Understand hourly bicycle rental demand patterns in Seoul across hours of the day, seasons, and holiday vs. non-holiday schedules to support fleet readiness and maintenance.",
    objectives: [
      "Track cumulative rentals, average rentals per operating hour, and peak hourly volume.",
      "Compare hourly, seasonal, and holiday demand patterns.",
    ],
    businessQuestions: [
      "Which hours have peak and lowest rental demand?",
      "How do rentals differ across seasons and holidays vs. regular days?",
    ],
    process: [
      "Report Page Tooltip",
      "Build KPI cards, hourly line chart, seasonal column chart, holiday bar chart, and Seasons/Holiday/Date slicer.",
    ],
    insights: [
      "Total rentals are 6M with 729.16 average rentals per operating hour and 4K single-hour peak.",
      "Demand peaks at Hour 8 (~1,050) and Hour 18 (~1,550) and hits troughs at Hours 4-5 (~140-150).",
      "Summer (~1,030) and Autumn (~920) lead over Spring (~740) and Winter (~220); No Holiday (~740) exceeds Holiday (~530).",
    ],
    limitations: [
      "No causal claims; city-specific scope (Seoul); no station-level stock data; descriptive analysis only; dedicated weather visuals are not shown on the overview page.",
    ],
    repository: "https://github.com/rafialbarkurniawan/seoul-bike-sharing-demand-analysis",
    screenshots: [
      {
        src: "/images/projects/project-10/seoul-bike-sharing-demand.png",
        caption: "Seoul Bike Sharing Demand",
      },
    ],
  },
  {
    id: 11,
    title: "Building Energy Consumption & What-if Scenario Dashboard",
    category: "Power BI",
    dataset: "UCI Appliances Energy Prediction",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Energy consumption analysis and scenario simulation.",
    businessProblem:
      "Monitor building electricity consumption and evaluate interactive energy-saving scenarios using a Saving Scenario % What-if Parameter.",
    objectives: [
      "Compare appliance vs. lighting energy consumption and hourly demand profiles.",
      "Simulate uniform percentage savings and post-reduction energy in DAX.",
    ],
    businessQuestions: [
      "How much energy is used by appliances versus lighting?",
      "Which hours have the lowest and highest appliance demand?",
      "How do 5%-30% saving scenarios affect estimated savings and remaining energy?",
    ],
    process: [
      "What-if Parameter",
      "Build KPI cards, daily line chart, comparison bar chart, hourly column chart, and date/Hour slicer.",
    ],
    insights: [
      "Appliances consumed 1.93K kWh (~96.3%) vs. lighting 75.03 kWh (~3.7%) over ~4.5 months.",
      "Hourly usage is lowest overnight (hours 0-6, ~48-58 Wh) and peaks at hour 18 (~190 Wh).",
      "At 25% savings, estimated savings are 482.00 kWh and remaining energy is 1.45K kWh (scaling linearly from ~96.40 kWh at 5% to ~578.40 kWh at 30%).",
    ],
    limitations: [
      "Single building over ~4.5 months; uniform percentage reduction assumption; no electricity tariff data; deterministic simulation rather than forecast.",
    ],
    repository: "https://github.com/rafialbarkurniawan/energy-consumption-dashboard",
    screenshots: [
      {
        src: "/images/projects/project-11/energy-consumption-dashboard.png",
        caption: "Energy Consumption Dashboard",
      },
    ],
  },
  {
    id: 12,
    title: "Digital Music Store Sales Analysis",
    category: "SQL",
    dataset: "Chinook Sample Database",
    source: "Chinook sample database",
    license: "MIT License",
    tools: ["SQLite", "DB Browser for SQLite", "SQL"],
    status: "Completed",
    shortDescription: "Music store sales analysis using relational queries.",
    businessProblem:
      "Analyze revenue, monthly trends, genre performance, customer concentration, and average invoice value across 412 invoices and 2,240 line items in Chinook_Sqlite.sqlite.",
    objectives: [
      "Summarize total revenue, monthly sales stability, and country-level invoice metrics.",
      "Rank top customers and music/media genres.",
    ],
    businessQuestions: [
      "Which country generates the highest total invoice value?",
      "Are there notable monthly sales increases or decreases?",
      "Which genre generates the highest revenue and unit volume?",
      "Is revenue concentrated among top customers, and how does average transaction value differ by country?",
    ],
    process: [
      "SELECT",
      "WHERE",
      "GROUP BY",
      "JOIN",
      "Run aggregate and date queries (strftime, SUM, AVG, COUNT, ROUND, ORDER BY) in SQLite.",
    ],
    insights: [
      "Total revenue is 2,328.60 across 412 invoices and 24 countries (overall average invoice 5.65); USA leads with 523.06 (91 invoices, 22.46%).",
      "Monthly sales average 38.81 (median 37.62) across 2021-01 to 2025-12.",
      "Rock leads with 835 units (37.28%) and 826.65 revenue (35.50%); top 10 customers contribute 451.20 (19.38%).",
    ],
    limitations: [
      "Simulated sample database; limited to a single digital music store; native currency units without FX conversion; no broader industry generalization.",
    ],
    repository: "https://github.com/rafialbarkurniawan/digital-music-store-sales-analysis-database-sql",
    screenshots: [
      {
        src: "/images/projects/project-12/month_revenue_analysis.png",
        caption: "Month Revenue Analysis",
      },
      {
        src: "/images/projects/project-12/top_10_member_by_invoice.png",
        caption: "Top 10 Member By Invoice",
      },
      {
        src: "/images/projects/project-12/genre_by_total_unit_sales.png",
        caption: "Genre By Total Unit Sales",
      },
      {
        src: "/images/projects/project-12/average_transaction_value_by_country.png",
        caption: "Average Transaction Value By Country",
      },
      {
        src: "/images/projects/project-12/total_invoices.png",
        caption: "Total Invoices",
      },
      {
        src: "/images/projects/project-12/total_invoices_by_country.png",
        caption: "Total Invoices By Country",
      },
    ],
  },
  {
    id: 13,
    title: "Retail Product & Shipping Performance Analysis",
    category: "SQL",
    dataset: "Northwind Sample Database",
    source: "Northwind sample database",
    license: "MIT License",
    tools: ["SQLite", "DB Browser for SQLite", "SQL"],
    status: "Completed",
    shortDescription: "Retail product and shipping performance analysis.",
    businessProblem:
      "Evaluate net sales by category and product, monthly revenue trends, average days to ship, and late shipment rates across carriers in Northwind SQLite.",
    objectives: [
      "Calculate net sales after discounts using modular SQL CTEs.",
      "Measure shipping duration and orders shipped after RequiredDate by carrier.",
    ],
    businessQuestions: [
      "Which category and products generate the highest net sales?",
      "How does net sales change month to month?",
      "What is the average shipping duration and late order count per carrier?",
    ],
    process: [
      "JOIN",
      "GROUP BY",
      "CTE",
      "Validate 16,282 orders, 609,283 order details, and discount range (0.0-0.25); compute julianday lead times and CASE late flags.",
    ],
    insights: [
      "Beverages leads categories ($92,163,407.67 net sales), and Côte de Blaye leads products ($53,265,895.23, 57.8% of Beverages).",
      "Average shipping duration is nearly identical across carriers (7.78-7.92 days), and 3,542 of 16,261 shipped orders (21.78%) were shipped after RequiredDate.",
    ],
    limitations: [
      "Simulated training dataset; net sales is not net profit; no COGS/freight cost data; ShippedDate measures dispatch rather than customer delivery; no causal proof.",
    ],
    repository: "https://github.com/rafialbarkurniawan/retail-product-and-shipping-performance-sql",
    screenshots: [
      {
        src: "/images/projects/project-13/total_orders.png",
        caption: "Total Orders",
      },
      {
        src: "/images/projects/project-13/total_order_details.png",
        caption: "Total Order Details",
      },
      {
        src: "/images/projects/project-13/discount_range.png",
        caption: "Discount Range",
      },
      {
        src: "/images/projects/project-13/monthly_net_sales.png",
        caption: "Monthly Net Sales",
      },
      {
        src: "/images/projects/project-13/shipping_performance.png",
        caption: "Shipping Performance",
      },
    ],
  },
  {
    id: 14,
    title: "Retail Sales Ranking & Running Total Analysis",
    category: "SQL",
    dataset: "Tableau Sample Superstore",
    source: "Tableau Sample Data",
    license: "Check the applicable Tableau sample-data terms.",
    tools: ["SQL", "SQLite", "DB Browser for SQLite"],
    status: "Completed",
    shortDescription: "Retail sales ranking and cumulative analysis.",
    businessProblem:
      "Evaluate retail sales performance across customers, product hierarchies, cumulative monthly growth, regions, and MoM changes using SQL window functions.",
    objectives: [
      "Rank top customers, sub-categories, and top products per category.",
      "Compute monthly running totals, regional shares, and MoM variance.",
    ],
    businessQuestions: [
      "Who are the top 10 customers by total sales?",
      "How do sub-categories rank and what is the top product per category?",
      "How do cumulative sales, regional shares, and MoM changes behave over time?",
    ],
    process: [
      "Ranking",
      "Running Total",
      "Use RANK(), DENSE_RANK(), PARTITION BY, SUM() OVER (ROWS UNBOUNDED PRECEDING), and LAG() in SQLite.",
    ],
    insights: [
      "Sean Miller leads customers ($25,043.05); Phones (~$330,007) and Chairs (~$328,449) lead sub-categories.",
      "Cumulative sales reach ~$2.29M with Q4 acceleration; West (~$725,458 / 31.6%) and East (~$678,781 / 29.5%) exceed 61% of total revenue.",
    ],
    limitations: [
      "Simulated dataset; gross sales rather than net profit; descriptive accumulation only; RANK() vs. DENSE_RANK() tie behavior.",
    ],
    repository: "https://github.com/rafialbarkurniawan/retail-sales-ranking-running-total-analysis-sql",
    screenshots: [
      {
        src: "/images/projects/project-14/customer_ranking_by_total_sales.png",
        caption: "Customer Ranking By Total Sales",
      },
      {
        src: "/images/projects/project-14/monthly_running_total_and_cumulative_sales.png",
        caption: "Monthly Running Total And Cumulative Sales",
      },
      {
        src: "/images/projects/project-14/sales_summary.png",
        caption: "Sales Summary",
      },
      {
        src: "/images/projects/project-14/month_over_month_comparison_with.png",
        caption: "Month Over Month Comparison With",
      },
    ],
  },
  {
    id: 15,
    title: "National Park Analysis",
    category: "Excel",
    dataset: "Dataset details need verification",
    source: "Not Found",
    license: "Not Found",
    tools: ["Microsoft Excel 2019 or Later"],
    status: "Not Completed — Microsoft Excel version Limitations",
    shortDescription: "Cannot use the dataset because of Microsoft Excel version limitations.",
    businessProblem: "",
    objectives: [],
    businessQuestions: [],
    process: [],
    insights: [],
    limitations: [],
    repository: "",
    screenshots: [],
  },
  {
    id: 16,
    title: "Traffic Volume & Peak-Hour Analysis",
    category: "Excel",
    dataset: "Metro Interstate Traffic Volume",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: [
      "Microsoft Excel 2019",
      "PivotTable",
      "Excel Formulas",
      "PivotChart",
    ],
    status: "Completed",
    shortDescription:
      "Traffic volume and peak-hour analysis using Excel 2019.",
    businessProblem:
      "Understand how hourly vehicular traffic volume on westbound I-94 varies across time of day, weekdays vs. weekends, public holidays, and weather conditions to support scheduling, incident readiness, and maintenance planning.",
    objectives: [
      "Inspect and standardize 48,204 hourly observations (2012-2018).",
      "Extract hour and day-type features in a structured Excel Table.",
      "Summarize traffic volume via PivotTables, PivotCharts, KPI cards, and slicers.",
    ],
    businessQuestions: [
      "When does traffic volume tend to be higher?",
      "How does traffic volume differ by day?",
      "Which conditions are associated with different traffic patterns?",
    ],
    process: [
      "Verify 48,204 records across 9 columns and standardize labels.",
      "Parse date_time into hour (0-23) and day type (Weekday vs. Weekend).",
      "Convert dataset into a structured Excel Table with KPI formulas (COUNTA, AVERAGE, MAX).",
      "Build PivotTables and PivotCharts for hourly, weekday/weekend, and weather views with slicers.",
    ],
    insights: [
      "Average traffic is 3,259.82 (max 7,280), peaking around Hour 16 (~5,660), Hour 17 (~5,310), and morning Hour 7 (~4,740 avg; 7,280 max), with troughs at Hours 1-4 (~370-520).",
      "Weekdays (~3,530 avg) are ~37% higher than Weekends (~2,580 avg).",
      "Clouds (~15,160 records; ~3,620 avg) and Clear (~13,390 records; ~3,060 avg) dominate observations; prioritize Hours 6-9 and 15-18 on weekdays and maintenance during Hours 1-4.",
    ],
    limitations: [
      "Single monitoring station on westbound I-94 (2012-2018); descriptive analysis only; no causal inference; small sample sizes for rare weather categories.",
    ],
    repository: "https://github.com/rafialbarkurniawan/traffic-volume-and-peak-hour-excel-2019-analysis",
    screenshots: [
      {
        src: "/images/projects/project-16/traffic-volume-and-peak-hour-analysis-dashboard.png",
        caption: "Traffic Volume And Peak Hour Analysis Dashboard",
      },
    ],
  },
  {
    id: 17,
    title: "Smart Home Energy Consumption",
    category: "Power BI",
    dataset: "UCI Appliances Energy Prediction",
    source: "UCI Machine Learning Repository",
    license: "Check dataset terms.",
    tools: ["Power BI"],
    status: "Archived — duplicate of other Project",
    shortDescription: "Duplicate project brief; excluded from the active portfolio.",
    businessProblem: "",
    objectives: [],
    businessQuestions: [],
    process: [],
    insights: [],
    limitations: [],
    repository: "",
    screenshots: [],
  },
  {
    id: 18,
    title: "Urban Air Quality Monitoring",
    category: "Power BI",
    dataset: "UCI Air Quality",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "Power Query", "DAX"],
    status: "Completed",
    shortDescription: "Air quality monitoring and time-based analysis.",
    businessProblem:
      "Track air pollutant concentrations (CO, NOx, NO2) over time and in relation to environmental conditions while accounting for incomplete sensor readings (-200).",
    objectives: [
      "Parse timestamps into Year, Month, and Hour hierarchies.",
      "Define DAX measures to exclude sentinel -200 values and track missingness.",
    ],
    businessQuestions: [
      "How do pollutant concentrations change across months and hours?",
      "How do -200 sentinel values impact averages and scatter visuals?",
    ],
    process: [
      "Cleaning sentinel value -200",
      "DateTime",
      "Hour",
      "Month",
      "Year",
      "DAX measures: COUNTROWS and AVERAGEX filtering out -200.",
    ],
    insights: [
      "Dataset spans 9,358 observations (2004-2005, Italy); NOx and NO2 peak in morning and evening commuter windows and rise in late autumn/winter.",
      "Uncleaned -200 sentinel entries distorted CO averages (-37.00 in the uncleaned screenshot) and negative scatter values.",
    ],
    limitations: [
      "Historical single-site data (2004-2005); -200 represents missingness; potential sensor drift/cross-sensitivity; no modern air-quality threshold claims or causation.",
    ],
    repository: "https://github.com/rafialbarkurniawan/urban-air-quality-monitoring-dashboard",
    screenshots: [
      {
        src: "/images/projects/project-18/urban-air-quality-monitoring-dashboard.png",
        caption: "Urban Air Quality Monitoring Dashboard",
      },
    ],
  },
  {
    id: 19,
    title: "Olist E-Commerce Sales Dashboard",
    category: "Power BI",
    dataset: "Brazilian E-Commerce Public Dataset by Olist",
    source: "Olist / Kaggle",
    license: "CC BY-NC-SA 4.0",
    tools: ["Power BI", "Power Query", "Data Modeling", "DAX"],
    status: "Completed",
    shortDescription: "E-commerce sales dashboard with relational data modeling.",
    businessProblem:
      "Evaluate sales performance across products, customers, and transaction timestamps using relational Olist CSV tables and Power BI data modeling.",
    objectives: [
      "Model Orders, OrderItems, Products, CategoryTranslation, and Customers with clear grain and keys.",
      "Display KPI summary cards and temporal/category/status/state visuals.",
    ],
    businessQuestions: [
      "How does sales value evolve over time?",
      "Which product categories generate the highest sales value?",
      "How are orders distributed across order statuses?",
      "Which states have the highest number of orders?",
      "What is the average sales value per order (Average Order Value)?",
    ],
    process: [
      "Relationships",
      "Data Modeling",
      "DAX",
      "Build KPI cards, sales trend line chart, category/state bar charts, and status column chart.",
    ],
    insights: [
      "Report structure focuses on temporal patterns across 2016-2018, category concentration, order completion statuses, state distribution, and AOV filter sensitivity.",
    ],
    limitations: [
      "Higher sales or order counts do not imply higher profitability because operating expenses, logistics costs, and margins are out of scope.",
      "Raw CSV files are not committed to the repository.",
    ],
    repository: "https://github.com/rafialbarkurniawan/e-commerce-sales-dashboard-powerbi",
    screenshots: [
      {
        src: "/images/projects/project-19/e-commerce-sales-dashboard.png",
        caption: "E Commerce Sales Dashboard",
      },
    ],
  },
  {
    id: 20,
    title: "Bike Sharing Demand Analysis",
    category: "Power BI",
    dataset: "UCI Bike Sharing Dataset",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Power BI", "DAX"],
    status: "Archived — duplicate of Project 2",
    shortDescription: "Duplicate project brief; excluded from the active portfolio.",
    businessProblem: "",
    objectives: [],
    businessQuestions: [],
    process: [],
    insights: [],
    limitations: [],
    repository: "",
    screenshots: [],
  },
  {
    id: 21,
    title: "Wine Quality Exploratory Data Analysis",
    category: "Python EDA",
    dataset: "UCI Wine Quality",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    status: "Completed",
    shortDescription: "Exploratory analysis of wine quality data.",
    businessProblem:
      "Explore physicochemical measurements and sensory quality scores to understand what drives quality ratings and how red and white wines differ.",
    objectives: [
      "Concatenate red (1,599) and white (4,898) samples into 6,497 rows and inspect quality distribution.",
      "Evaluate chemical correlations with wine quality.",
    ],
    businessQuestions: [
      "How are quality scores distributed across red and white wines?",
      "Is there a difference in average quality and alcohol between red and white wines?",
      "Which chemical attributes correlate most strongly with quality?",
    ],
    process: [
      "Data Cleaning",
      "Descriptive Statistics",
      "EDA",
      "Visualization",
      "Load CSVs with ';' delimiter, compute correlation matrix, and export distribution/heatmap charts.",
    ],
    insights: [
      "Scores cluster at 5 (32.91%) and 6 (43.65%); White wine averages 5.88 vs. Red 5.64 (overall 5.82).",
      "Alcohol correlates positively with quality (r = +0.4443), whereas density (r = -0.3059), volatile acidity (r = -0.2657), and chlorides (r = -0.2007) correlate negatively.",
    ],
    limitations: [
      "Separate red/white correlation matrices, non-parametric/parametric tests, and duplicate checks are noted as follow-up QA steps.",
    ],
    repository: "https://github.com/rafialbarkurniawan/wine-quality-exploratory-data-anlaysis-python-EDA",
    screenshots: [
      {
        src: "/images/projects/project-21/wine_quality_distribution.png",
        caption: "Wine Quality Distribution",
      },
      {
        src: "/images/projects/project-21/wine_quality_correlation_heatmap.png",
        caption: "Wine Quality Correlation Heatmap",
      },
    ],
  },
  {
    id: 22,
    title: "Global Energy Transition & Economic Development",
    category: "Python EDA",
    dataset: "World Bank WDI (2000–2022)",
    source: "World Bank Open Data API",
    license: "CC BY 4.0",
    tools: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Data Visualization",
    ],
    status: "Completed",
    shortDescription: "Python EDA exploring energy transition and economic development.",
    businessProblem:
      "Understand how economic development relates to energy transition across countries (2000–2022), electricity access, and CO2 emissions per capita without causal claims.",
    objectives: [
      "Fetch and outer-merge WDI indicators without zero-imputing missing values.",
      "Analyze missingness, unweighted yearly averages, correlations, and multivariate visualizations.",
    ],
    businessQuestions: [
      "How has renewable energy evolved in Indonesia, China, India, the United States, and Germany (2000–2022)?",
      "Is there a pattern between GDP per capita and renewable energy consumption?",
      "How does electricity access relate to CO2 emissions per capita?",
      "Which countries saw the largest changes, and what linear correlations exist?",
    ],
    process: [
      "Fetch indicators via fetch_world_bank_data(code) and outer-merge on country_code, country, region, and year.",
      "Verify 0 duplicate (country_code, year) rows across 261 unique country codes and validate plausibility.",
      "Create exploratory gdp_segment bins and generate 7 visualizations in outputs/.",
    ],
    insights: [
      "Log-scaled GDP vs. renewable share shows broad dispersion rather than a uniform income-driven transition.",
      "Among Indonesia, China, India, the US, and Germany, Indonesia remains highest in share despite early declines while Germany trends upward.",
    ],
    limitations: [
      "No causal inference; pooled trend confounding; aggregate rows (e.g., AFE) were not explicitly filtered; custom GDP bins; incomplete printed summaries for Viz 2-6.",
    ],
    repository: "https://github.com/rafialbarkurniawan/globar-energy-transition-and-economic-development",
    screenshots: [
      {
        src: "/images/projects/project-22/country_trend.png",
        caption: "Country Trend",
      },
      {
        src: "/images/projects/project-22/renewable_comparison.png",
        caption: "Renewable Comparison",
      },
      {
        src: "/images/projects/project-22/gdp_renewable_scatter.png",
        caption: "GDP Renewable Scatter",
      },
      {
        src: "/images/projects/project-22/electricity_co2_scatter.png",
        caption: "Electricity CO2 Scatter",
      },
      {
        src: "/images/projects/project-22/correlation_heatmap.png",
        caption: "Correlation Heatmap",
      },
      {
        src: "/images/projects/project-22/renewable_by_gdp_segment.png",
        caption: "Renewable By GDP Segment",
      },
      {
        src: "/images/projects/project-22/energy_development_dashboard.png",
        caption: "Energy Development Dashboard",
      },
    ],
  },
  {
    id: 23,
    title: "Bike-Sharing Demand Analysis — Data Storytelling",
    category: "Data Storytelling",
    dataset: "UCI Bike Sharing Dataset — hour.csv and day.csv",
    source: "UCI Machine Learning Repository",
    license: "CC BY 4.0",
    tools: ["Python", "Pandas", "NumPy", "Seaborn"],
    status: "Completed",
    shortDescription:
      "Bike-sharing demand analysis translated into business storytelling and recommendations.",
    businessProblem:
      "How can the bike-sharing operator optimize fleet availability and operational efficiency in Washington, D.C. based on demand patterns across hours, user segments, seasons, and weather conditions?",
    objectives: [
      "Identify peak and trough rental hours across the day.",
      "Compare rental behavior between working days and non-working days.",
      "Evaluate weather and seasonal sensitivity of rental volume.",
      "Differentiate registered commuter demand from casual leisure demand.",
    ],
    businessQuestions: [
      "When is bike demand highest?",
      "Does demand differ between working days and non-working days (weekends/holidays)?",
      "How do weather conditions relate to rental volume?",
      "How does registered user behavior differ from casual user behavior?",
    ],
    process: [
      "Validate hour.csv (17,379 rows, 17 columns, 0 missing, 0 duplicates) against day.csv (731 rows, 16 columns).",
      "Engineer features for year, day_type, season_name, weather_name, and hourly dominant user_type.",
      "Compute summary statistics (cnt mean 189.46, std 181.39, max 977; registered mean 153.79; casual mean 35.68).",
      "Build visual storytelling artifacts and draft report.txt, README.md, and a 7-slide presentation PDF.",
    ],
    insights: [
      "Hourly demand follows a bimodal commuter curve with peaks at 08:00 and 17:00-18:00, and overnight troughs between 02:00 and 05:00.",
      "Registered users account for 81.2% of mean hourly volume (153.79/hr vs. casual 35.68/hr) and drive weekday commute spikes.",
      "Demand is highest in clear weather, moderates in mist/cloudy conditions, drops sharply in light rain/snow, and peaks in Fall/Summer under the dataset's season coding.",
    ],
    limitations: [
      "Historical data covers 2011-2012 and may not reflect current rider behavior, e-bike adoption, or updated station networks.",
      "An explicit side-by-side hourly-vs-daily total reconciliation check was not printed in the captured notebook output.",
      "user_type flags hourly dominance rather than unique rider identities.",
    ],
    repository: "https://github.com/rafialbarkurniawan/bike-sharing-demand-Python-EDA-and-storytelling",
    screenshots: [
      {
        src: "/images/projects/project-23/hourly_demand.png",
        caption: "Hourly Demand",
      },
      {
        src: "/images/projects/project-23/user_behavior.png",
        caption: "User Behavior",
      },
      {
        src: "/images/projects/project-23/season_demand.png",
        caption: "Season Demand",
      },
      {
        src: "/images/projects/project-23/weather_day_demand.png",
        caption: "Weather Day Demand",
      },
    ],
  },
];

export { projects };
