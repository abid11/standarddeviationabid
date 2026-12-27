import type { BlogArticle } from './articlesPart1';

export const ARTICLES_PART_2: BlogArticle[] = [
  {
    slug: 'standard-deviation-in-excel-and-statistics',
    title: 'Standard Deviation in Excel, Google Sheets & Statistics Software',
    metaTitle: 'Standard Deviation in Excel & Google Sheets — Formula Guide',
    description:
      'Compare STDEV.S, STDEV.P, STDEVA, and legacy Excel standard deviation formulas, plus equivalent functions in Python, R, and SQL.',
    category: 'Tools & Practice',
    publishedDate: '2026-12-27',
    readTime: '6 min read',
    excerpt:
      'Stop guessing between STDEV.S, STDEV.P, and STDEV. Here is a complete reference for spreadsheet formulas, Python, R, and verifying output against our calculator.',
    relatedSlugs: [
      'population-vs-sample-standard-deviation',
      'common-statistics-mistakes',
      'how-to-calculate-variance',
    ],
    sections: [
      {
        heading: 'Choosing the right Excel or Google Sheets formula',
        paragraphs: [
          'Modern versions of Microsoft Excel and Google Sheets provide explicit function names so you never accidentally divide by the wrong denominator. Always use the dot-suffixed functions (STDEV.S and STDEV.P) rather than the older legacy aliases.',
        ],
        table: {
          headers: ['Function', 'Mode', 'Denominator', 'Behavior on Text/Blank Cells'],
          rows: [
            ['=STDEV.S(range)', 'Sample (s)', 'n − 1', 'Ignores text and empty cells'],
            ['=STDEV.P(range)', 'Population (σ)', 'N', 'Ignores text and empty cells'],
            ['=STDEV(range)', 'Sample (legacy)', 'n − 1', 'Kept for backward compatibility'],
            ['=STDEVP(range)', 'Population (legacy)', 'N', 'Kept for backward compatibility'],
            ['=STDEVA(range)', 'Sample (incl. text)', 'n − 1', 'Treats text as 0 and TRUE as 1'],
          ],
        },
      },
      {
        heading: 'Verifying with the classic test dataset',
        paragraphs: [
          'Suppose you place the eight numbers 2, 4, 4, 4, 5, 5, 7, 9 into cells A1 through A8. Typing =STDEV.P(A1:A8) returns exactly 2. Typing =STDEV.S(A1:A8) returns 2.138089935. If you paste that exact same column straight out of Excel into our [Standard Deviation Calculator](/), the tool splits tabs and newlines automatically and confirms both results down to six decimal places.',
          'To compute variance directly in a spreadsheet, swap STDEV for VAR: use =VAR.S(A1:A8) for sample variance (4.571429) and =VAR.P(A1:A8) for population variance (4). Notice that =SQRT(VAR.S(A1:A8)) always equals =STDEV.S(A1:A8).',
        ],
      },
      {
        heading: 'Common spreadsheet pitfalls to avoid',
        paragraphs: [
          'Three subtle spreadsheet quirks trip up analysts regularly:',
        ],
        listItems: [
          'Using STDEVA unintentionally: text labels such as "N/A" or "pending" get converted to zero, artificially pulling the mean down and inflating standard deviation.',
          'Numbers stored as text: imported CSV columns occasionally store values like "42" as text strings. STDEV.S and STDEV.P silently ignore text-formatted numbers, shrinking your sample count without throwing an error.',
          'Including a total row: dragging A1:A100 accidentally over a summary sum row at the bottom drastically inflates both mean and SD.',
        ],
      },
      {
        heading: 'Default behavior in Python, R, and SQL',
        paragraphs: [
          'Here is a crucial fact that catches developers off guard: different programming ecosystems choose opposite default denominators! Check the degrees-of-freedom parameter (ddof) explicitly whenever moving code between tools:',
        ],
        listItems: [
          'R: sd(x) computes sample SD (n − 1) by default.',
          'Python pandas: Series.std() uses ddof=1 (sample SD) by default.',
          'Python NumPy: np.std(x) uses ddof=0 (population SD) by default — pass ddof=1 for sample SD.',
          'Python statistics module: stdev(x) is sample SD; pstdev(x) is population SD.',
          'PostgreSQL / SQL: STDDEV_SAMP(col) computes sample SD; STDDEV_POP(col) computes population SD.',
        ],
      },
      {
        heading: 'Building a quick verification habit',
        paragraphs: [
          'Whenever you automate a spreadsheet or data pipeline, validate your formula on a tiny hand-checked subset (such as 2, 4, 4, 4, 5, 5, 7, 9) and verify the count (n) matches the number of actual measurements you intended to include. For background on why Excel distinguishes .S from .P, read [Population vs. Sample Standard Deviation](/blog/population-vs-sample-standard-deviation).',
        ],
      },
      {
        heading: 'Handling filtered tables and missing values cleanly',
        paragraphs: [
          'In dynamic Excel dashboards, standard STDEV.S formulas still include rows hidden by an AutoFilter. To compute sample standard deviation strictly on visible filtered rows, use =SUBTOTAL(107, A2:A100) for STDEV.S or =SUBTOTAL(108, A2:A100) for STDEV.P. This prevents hidden categories from silently distorting summary statistics during executive reviews.',
          'Similarly, in SQL and Python pipelines, document clearly whether NULL values represent missing readings (exclude them) or true zero events (explicitly coalesce to 0). Explicit choices keep cross-team reports reproducible and prevent unexpected swings when refreshing historical datasets.',
        ],
      },
    ],
  },
  {
    slug: 'variance-vs-standard-deviation',
    title: 'Variance vs. Standard Deviation: Key Differences and When to Use Each',
    metaTitle: 'Variance vs Standard Deviation — Differences & When to Use',
    description:
      'Compare variance and standard deviation side by side: units, formulas, mathematical roles, and clear rules on which metric to communicate.',
    category: 'Formulas',
    publishedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Variance and standard deviation measure the exact same concept of spread, separated only by a square root. Learn why both exist and when each one shines.',
    relatedSlugs: [
      'how-to-calculate-variance',
      'standard-deviation-explained-simply',
      'coefficient-of-variation-explained',
    ],
    sections: [
      {
        heading: 'Two views of the same dispersion',
        paragraphs: [
          'Variance and standard deviation are linked by the simplest mathematical relationship in statistics: standard deviation is the positive square root of variance, and variance is standard deviation squared. Neither metric contains hidden information absent from the other — if you know one, you know both immediately.',
          'Why keep both around? Because one is optimized for algebraic calculation inside larger models, while the other is optimized for human comprehension and direct unit comparison.',
        ],
        formula: 'Variance = (Standard Deviation)²    |    Standard Deviation = √Variance',
      },
      {
        heading: 'Side-by-side comparison',
        paragraphs: [
          'Use this quick reference table when deciding which measure belongs in your analysis or presentation:',
        ],
        table: {
          headers: ['Property', 'Variance (σ² or s²)', 'Standard Deviation (σ or s)'],
          rows: [
            ['Units', 'Squared original units (e.g., cm²)', 'Original units (e.g., cm)'],
            ['Ease of reading', 'Hard to visualize directly', 'Directly comparable to mean'],
            ['Primary role', 'Algebra, ANOVA, regression, theory', 'Reporting spread, z-scores, CI'],
            ['Additive for independent vars', 'Yes: Var(X+Y) = Var(X)+Var(Y)', 'No: SD does not add directly'],
            ['Example (2,4,4,4,5,5,7,9 pop.)', '4', '2'],
          ],
        },
      },
      {
        heading: 'Why variance dominates mathematical theory',
        paragraphs: [
          'Imagine tracking total daily delivery delay across two independent legs of a trip. Leg 1 has mean 10 min and SD 3 min (variance 9). Leg 2 has mean 20 min and SD 4 min (variance 16). To find the combined variability of the total trip, you cannot add 3 + 4 = 7. Instead, you add the variances: 9 + 16 = 25 minutes squared, then take the square root to obtain a combined SD of 5 minutes.',
          'Because variance removes the square root sign, algebraic rules stay clean and linear. That is why advanced methods like analysis of variance (ANOVA), principal component analysis (PCA), and R-squared decomposition operate directly on variance.',
        ],
      },
      {
        heading: 'Why standard deviation dominates communication',
        paragraphs: [
          'Nobody intuitively understands what “16 dollars squared” or “400 milliseconds squared” feels like. Taking the square root converts variance straight back into dollars ($4) or milliseconds (20 ms). That allows you to place SD directly beside the mean (for example, 120 ms ± 20 ms) and apply the [Empirical Rule (68–95–99.7)](/blog/empirical-rule-68-95-99-7-explained) in plain language.',
        ],
      },
      {
        heading: 'A subtle numerical quirk: values between 0 and 1',
        paragraphs: [
          'Most people expect standard deviation to always look smaller than variance. That holds true whenever variance is greater than 1 (for example, √9 = 3). However, when variance lies between 0 and 1, taking the square root actually produces a larger number! For instance, a variance of 0.25 has a standard deviation of √0.25 = 0.50. You can see both quantities calculated cleanly together in the [Standard Deviation Calculator](/).',
        ],
      },
      {
        heading: 'Summary rule of thumb',
        paragraphs: [
          'Use variance when building equations, combining independent sources of error, or running formal statistical decompositions. Use standard deviation when explaining results to stakeholders, comparing data values against the mean, or checking how tightly values cluster around an average. For complete step-by-step arithmetic, review [How to Calculate Variance](/blog/how-to-calculate-variance).',
        ],
      },
    ],
  },
  {
    slug: 'z-scores-explained',
    title: 'Z-Scores Explained: Formula, Interpretation & Worked Examples',
    metaTitle: 'Z-Scores Explained — Formula, Examples & Standard Deviations',
    description:
      'Learn what a z-score means, how to calculate it from mean and standard deviation, and how to compare values from completely different distributions.',
    category: 'Interpretation',
    publishedDate: '2026-12-27',
    readTime: '6 min read',
    excerpt:
      'A z-score expresses any observation in standard deviation units from the mean, letting you compare exams, athletes, or experiments on a single common ruler.',
    relatedSlugs: [
      'empirical-rule-68-95-99-7-explained',
      'standard-deviation-explained-simply',
      'what-does-standard-deviation-tell-you',
    ],
    sections: [
      {
        heading: 'What a z-score actually measures',
        paragraphs: [
          'A z-score (also called a standard score) tells you exactly how many standard deviations a specific data point sits above or below the mean. A positive z-score means the value lies above average; a negative z-score means it lies below average; a z-score of zero means the value matches the mean exactly.',
          'Because z-scores remove original units completely, they let you standardize and compare measurements taken on entirely different scales — such as comparing a score on a chemistry test graded out of 100 against a biology test graded out of 50.',
        ],
        formula: 'z = (x − μ) / σ    (Population)    |    z = (x − x̄) / s    (Sample)',
      },
      {
        heading: 'Step-by-step worked example',
        paragraphs: [
          'Consider our familiar dataset 2, 4, 4, 4, 5, 5, 7, 9, which has a population mean of 5 and a population standard deviation of 2. Let us convert the value x = 9 and the value x = 2 into population z-scores:',
        ],
        listItems: [
          'For x = 9: z = (9 − 5) / 2 = +2.0. The value 9 sits exactly 2 standard deviations above the mean.',
          'For x = 2: z = (2 − 5) / 2 = −1.5. The value 2 sits 1.5 standard deviations below the mean.',
          'For x = 5: z = (5 − 5) / 2 = 0.0. The value 5 equals the mean.',
        ],
      },
      {
        heading: 'Comparing two exam scores fairly',
        paragraphs: [
          'Suppose Priya scores 82 on a physics exam (mean 70, SD 6) and 88 on a history exam (mean 80, SD 8). On raw percentage points, history looks stronger (88 vs. 82). Now calculate both z-scores: Physics z = (82 − 70) / 6 = +2.0, while History z = (88 − 80) / 8 = +1.0.',
          'Relative to classmates, Priya’s physics score sits two full standard deviations above average — placing her far closer to the top of the class than her history score does.',
        ],
      },
      {
        heading: 'Connecting z-scores to the Empirical Rule',
        paragraphs: [
          'When underlying data follows an approximately normal bell curve, z-scores translate directly into rough percentiles via the [Empirical Rule](/blog/empirical-rule-68-95-99-7-explained):',
        ],
        table: {
          headers: ['z-score', 'Interpretation', 'Approx. Percentile (Normal)'],
          rows: [
            ['−2.0', '2 SD below mean (unusually low)', '~2.3rd percentile'],
            ['−1.0', '1 SD below mean', '~15.9th percentile'],
            ['0.0', 'Exactly at the mean', '50th percentile'],
            ['+1.0', '1 SD above mean', '~84.1st percentile'],
            ['+2.0', '2 SD above mean (unusually high)', '~97.7th percentile'],
            ['+3.0', '3 SD above mean (extreme outlier)', '~99.87th percentile'],
          ],
        },
      },
      {
        heading: 'Finding z-scores automatically',
        paragraphs: [
          'Every row in the Step-by-Step Deviation Table inside our [Standard Deviation Calculator](/) displays its exact population or sample z-score right beside the squared deviation, and hovering any dot on the bell curve reveals its z-score instantaneously. Remember that if all numbers in a dataset are identical (SD = 0), z-scores are undefined because division by zero is not possible.',
        ],
      },
      {
        heading: 'Reversing a z-score back to raw units',
        paragraphs: [
          'Standard scores also work cleanly in reverse. Suppose you want to know what raw value corresponds to a z-score of +1.5 when the mean is 70 and the standard deviation is 6. Rearranging the formula gives x = μ + z × σ = 70 + 1.5 × 6 = 79. This reverse calculation powers target setting, percentile thresholds, and tolerance limits across testing and engineering.',
          'Be mindful that z-scores do not magically turn a skewed dataset into a normal bell curve. Standardizing shifts the center to 0 and rescales spread to 1, while preserving the exact underlying shape and skewness of the original observations.',
        ],
      },
    ],
  },
  {
    slug: 'coefficient-of-variation-explained',
    title: 'Coefficient of Variation (CV) Explained: Formula & Relative Spread',
    metaTitle: 'Coefficient of Variation (CV) Explained — Formula & Guide',
    description:
      'Learn how to calculate and interpret the Coefficient of Variation (CV = SD / Mean × 100%) to compare variability across different units and scales.',
    category: 'Interpretation',
    publishedDate: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Standard deviation tells you absolute spread, while CV expresses spread as a percentage of the mean. Learn when CV is essential — and when you should avoid using it.',
    relatedSlugs: [
      'what-does-standard-deviation-tell-you',
      'variance-vs-standard-deviation',
      'standard-deviation-explained-simply',
    ],
    sections: [
      {
        heading: 'Why raw standard deviation cannot compare different scales',
        paragraphs: [
          'Suppose a quality engineer compares the weight consistency of two products: precision screws (mean 10 g, SD 0.5 g) and shipping crates (mean 50,000 g, SD 500 g). Looking at raw SD alone, the crates appear one thousand times noisier than the screws (500 g vs. 0.5 g). Yet intuitively, being off by 500 g on a 50 kg crate is far tighter proportionally than being off by 0.5 g on a 10 g screw.',
          'The Coefficient of Variation (CV) solves this exact problem by dividing standard deviation by the mean and expressing the result as a unitless percentage.',
        ],
        formula: 'CV = (σ / |μ|) × 100%    (Population)    |    CV = (s / |x̄|) × 100%    (Sample)',
      },
      {
        heading: 'Calculating CV on the two products',
        paragraphs: [
          'For the precision screws: CV = (0.5 / 10) × 100% = 5.0%. For the shipping crates: CV = (500 / 50,000) × 100% = 1.0%. Proportionally, the crate-filling line is five times more consistent than the screw manufacturing line — the exact opposite of what raw SD suggested.',
          'Because CV cancels out the unit of measurement, it also works seamlessly when comparing entirely different physical dimensions (for example, millimeters versus seconds, or USD versus EUR).',
        ],
      },
      {
        heading: 'Typical benchmark bands (context dependent)',
        paragraphs: [
          'While acceptable CV varies sharply by industry, these rough reference points help frame the number:',
        ],
        table: {
          headers: ['CV Range', 'Typical Reading', 'Common Context'],
          rows: [
            ['Under 10%', 'Very low relative spread', 'Precision manufacturing, lab assays'],
            ['10% – 25%', 'Moderate relative spread', 'Operations, sales volume, test scores'],
            ['25% – 50%', 'Substantial variability', 'Survey metrics, weather measurements'],
            ['Over 50%', 'High relative spread', 'Volatile stocks, skewed traffic metrics'],
          ],
        },
      },
      {
        heading: 'When you should NOT use CV',
        paragraphs: [
          'CV is only meaningful for ratio-scale data that has a true, non-arbitrary zero (like weight, revenue, height, or duration). Avoid CV in three cases:',
        ],
        listItems: [
          'When the mean is zero or close to zero: dividing by zero is undefined, and tiny near-zero means blow CV up into misleading thousands of percent.',
          'On interval scales with arbitrary zero points: Celsius and Fahrenheit temperatures shift CV completely depending on which scale you pick (Convert to Kelvin first if you truly need relative variability).',
          'When positive and negative values cancel around zero: daily profit/loss series or z-scored features make |mean| unrepresentative of scale.',
        ],
      },
      {
        heading: 'Computing CV alongside SD',
        paragraphs: [
          'Our [Standard Deviation Calculator](/) computes CV automatically using the active mode (σ/|μ| for Population or s/|x̄| for Sample) and safely marks it as Undefined whenever the mean equals zero. Pair it with the insights from [What Does Standard Deviation Tell You?](/blog/what-does-standard-deviation-tell-you) for complete context.',
        ],
      },
      {
        heading: 'Real-world CV example on the classic test set',
        paragraphs: [
          'Using the dataset 2, 4, 4, 4, 5, 5, 7, 9 (mean = 5), the population standard deviation is 2, which produces a population CV of (2 / 5) × 100% = 40%. Using the sample standard deviation of approximately 2.138090 produces a sample CV of roughly 42.76%. Both numbers immediately show that the typical observation fluctuates by about two-fifths of the average.',
          'In financial analysis, the inverse idea appears in the Sharpe ratio, which compares excess return against volatility. Whether you track laboratory repeatability, warehouse throughput, or weekly demand, CV gives you a crisp percentage benchmark whenever you need to compare consistency across groups of different sizes.',
        ],
      },
    ],
  },
  {
    slug: 'common-statistics-mistakes',
    title: '7 Common Statistics Mistakes With Standard Deviation (And How to Fix Them)',
    metaTitle: '7 Common Standard Deviation Mistakes — Statistics Pitfalls',
    description:
      'Avoid the most frequent errors with standard deviation: mixing up N and n−1, ignoring outliers, confusing SD with standard error, and assuming normality blindly.',
    category: 'Tools & Practice',
    publishedDate: '2026-12-27',
    readTime: '7 min read',
    excerpt:
      'Even experienced analysts occasionally mix up standard error and standard deviation or apply the Empirical Rule to skewed data. Here are seven mistakes to catch early.',
    relatedSlugs: [
      'population-vs-sample-standard-deviation',
      'standard-deviation-in-excel-and-statistics',
      'empirical-rule-68-95-99-7-explained',
    ],
    sections: [
      {
        heading: '1. Confusing standard deviation with standard error',
        paragraphs: [
          'This is perhaps the single most widespread error in scientific charts and business dashboards. Standard deviation (SD) measures the spread of individual observations in your dataset. Standard error of the mean (SEM = s / √n) measures the uncertainty of your estimated mean. Because SEM shrinks rapidly as sample size grows, plotting error bars using SEM makes noisy data look falsely precise.',
          'Fix: ask whether your reader wants to see how varied individual items are (report SD) or how tightly you pinned down the population average (report SEM or a confidence interval). Label every error bar explicitly.',
        ],
      },
      {
        heading: '2. Using the wrong denominator (N vs. n − 1)',
        paragraphs: [
          'Mixing up population SD (σ) and sample SD (s) introduces noticeable error whenever sample size is small. It is especially easy to stumble when switching between Excel (STDEV.S vs. STDEV.P) and Python NumPy (default ddof=0). Review our comparison in [Population vs. Sample Standard Deviation](/blog/population-vs-sample-standard-deviation) and check software defaults carefully.',
        ],
      },
      {
        heading: '3. Ignoring outliers and data-entry errors',
        paragraphs: [
          'Because deviations are squared, a single misplaced decimal point (such as 120 instead of 12.0) explodes the variance and drags the mean away from where most values actually live. Always visualize the dots alongside the bell curve in the [Standard Deviation Calculator](/) and compare the mean against the median before publishing summary figures.',
        ],
      },
      {
        heading: '4. Applying the 68–95–99.7 rule to non-normal data',
        paragraphs: [
          'The [Empirical Rule](/blog/empirical-rule-68-95-99-7-explained) works strictly for roughly symmetric, bell-shaped distributions. Applying mean ± 2 SD to heavily skewed metrics — like website load times or household income — often produces impossible negative lower limits and inaccurate coverage estimates. For skewed data, report the median, quartiles (IQR), and percentiles alongside SD.',
        ],
      },
      {
        heading: '5. Comparing raw SD values across different scales',
        paragraphs: [
          'Saying “Metric A varies more than Metric B” simply because 12 exceeds 3 is invalid when the two metrics have vastly different averages or units. Normalize positive ratio variables using the [Coefficient of Variation](/blog/coefficient-of-variation-explained) before drawing conclusions about relative consistency.',
        ],
      },
      {
        heading: '6. Averaging standard deviations directly',
        paragraphs: [
          'Suppose Group 1 has SD = 4 and Group 2 has SD = 8. The combined standard deviation is rarely 6. Because standard deviations involve square roots, averaging them directly drops both sample-size weighting and the difference between group means. Always pool raw observations when available, or combine variances properly using the pooled-variance formula.',
        ],
      },
      {
        heading: '7. Reporting too many decimal places',
        paragraphs: [
          'If your raw measurements are rounded to whole integers (for instance, test scores like 74, 81, 90), quoting a standard deviation as 8.14928371 suggests fake precision beyond what the original instrument captured. As a clean editorial convention, report the mean and standard deviation with one or two extra decimal places beyond the raw data — while keeping full unrounded precision during intermediate calculations.',
        ],
      },
      {
        heading: 'A fast pre-publish sanity check',
        paragraphs: [
          'Before sharing any table, thesis section, or dashboard summary, take sixty seconds to sanity-check your dispersion numbers: verify n matches your intended record count, confirm whether you used Population (N) or Sample (n − 1), scan the plotted data points for obvious typos, and make sure standard deviation is reported in the same units as the average. Catching these basic errors once prevents hours of confusion for readers.',
        ],
      },
    ],
  },
];
