export const services = [
  { id: 'analysis', icon: 'eda', name: 'Python data analysis', text: 'Turn a spreadsheet or export into clear answers: what is in the data, what stands out and what to check next.',
    deliverables: ['Notebook or script you can re-run', 'Short written summary of findings', 'Charts for the main results'], tech: ['Python', 'Pandas', 'NumPy', 'Jupyter'] },
  { id: 'cleaning', icon: 'sql', name: 'Excel and CSV data cleaning', text: 'Fix duplicates, missing values, mixed formats and inconsistent labels so the file is ready to use.',
    deliverables: ['Cleaned Excel or CSV file', 'List of every change made', 'Reusable cleaning script on request'], tech: ['Python', 'Pandas', 'Excel', 'CSV'] },
  { id: 'visualization', icon: 'viz', name: 'Data visualisation', text: 'Charts that show a result at a glance, built from your data and labelled for the people who will read them.',
    deliverables: ['Chart images or a short report', 'Source data and code'], tech: ['Matplotlib', 'Seaborn', 'Power BI', 'Tableau'] },
  { id: 'automation', icon: 'git', name: 'Python automation', text: 'Scripts that take over routine data jobs such as merging files, renaming columns or producing a weekly summary.',
    deliverables: ['Working Python script', 'Plain instructions for running it'], tech: ['Python', 'Pandas'] },
  { id: 'ml', icon: 'ml', name: 'Basic machine learning prototypes', text: 'A first working model on your dataset, with a fair check of how well it performs. A prototype, not a production system.',
    deliverables: ['Trained baseline model', 'Evaluation summary with error measures', 'Notes on limits and next steps'], tech: ['Scikit-learn', 'Regression', 'Classification', 'Python'] },
];
