export const SECTOR_DEFAULTS = {
  'AI/ML':         ['Python','Machine Learning','TensorFlow','Deep Learning','MLOps','NLP','Computer Vision','PyTorch','Statistics','Large Language Models','Prompt Engineering','LangChain'],
  'Cybersecurity': ['Network Security','Penetration Testing','Cloud Security','Zero Trust Security','SIEM & SOC','Linux','Python','Threat Intelligence','Incident Response','Cryptography'],
  'Data Science':  ['Python','SQL','Machine Learning','Data Engineering','Apache Spark','Statistics','Tableau','Pandas','Real-time Analytics','Feature Engineering','Snowflake','dbt'],
  'Green Energy':  ['Solar PV Design','Energy Storage Systems','Smart Grid Technology','Carbon Footprint Analysis','AutoCAD','MATLAB','Wind Energy Engineering','Energy Modeling','Sustainability'],
  'Cloud':         ['AWS','Kubernetes','Docker','Terraform','CI/CD','Infrastructure as Code','Azure','Linux','Serverless Computing','Cloud Security','Helm','Ansible'],
  'Web Dev':       ['JavaScript','React','Node.js','HTML/CSS','SQL','Git','REST APIs','TypeScript','MongoDB','Docker','Next.js','GraphQL'],
  'Blockchain':    ['Solidity','Ethereum','Web3.js','Smart Contracts','DeFi','JavaScript','Cryptography'],
};

export const SECTOR_SKILLS = {
  'AI/ML': ['Python','TensorFlow','PyTorch','Machine Learning','Deep Learning','NLP','Computer Vision','Prompt Engineering','MLOps','Statistics','Large Language Models','Scikit-learn','Jupyter','Keras','OpenCV','Feature Engineering','Pandas','NumPy'],
  'Cybersecurity': ['Network Security','Linux','Python','SIEM & SOC','Penetration Testing','Cloud Security','Zero Trust Security','Threat Intelligence','Incident Response','Cryptography','Firewalls','Kali Linux','Nmap','Wireshark','Risk Assessment'],
  'Data Science': ['Python','SQL','Tableau','Power BI','Apache Spark','Data Engineering','Statistics','Machine Learning','R','Pandas','NumPy','ETL','Airflow','Kafka','Feature Engineering','Real-time Analytics','Business Intelligence'],
  'Green Energy': ['Solar PV Design','Energy Storage Systems','Smart Grid Technology','Carbon Footprint Analysis','AutoCAD','MATLAB','Wind Energy Engineering','Energy Modeling','Project Management','PVsyst','Sustainability'],
  'Cloud': ['AWS','Azure','GCP','Docker','Kubernetes','Terraform','Infrastructure as Code','Serverless Computing','CI/CD','Linux','Python','Networking','Ansible','Helm','Cloud Security'],
  'Web Dev': ['JavaScript','React','Node.js','HTML/CSS','TypeScript','REST APIs','SQL','Git','MongoDB','GraphQL','Docker','Express.js','Vue.js','PostgreSQL','Redis']
};

export const SKILL_KEYWORDS = [
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'keras', 'scikit-learn',
  'nlp', 'natural language processing', 'computer vision', 'neural network', 'cnn', 'rnn',
  'transformer', 'bert', 'gpt', 'llm', 'large language model', 'mlops', 'feature engineering',
  'prompt engineering', 'opencv', 'yolo', 'hugging face', 'langchain',
  'python', 'r', 'sql', 'pandas', 'numpy', 'matplotlib', 'seaborn', 'jupyter',
  'tableau', 'power bi', 'apache spark', 'hadoop', 'kafka', 'airflow', 'dbt',
  'data engineering', 'etl', 'data pipeline', 'statistics', 'analytics',
  'cybersecurity', 'penetration testing', 'ethical hacking', 'nmap', 'metasploit',
  'wireshark', 'siem', 'soc', 'zero trust', 'cloud security', 'network security',
  'threat intelligence', 'incident response', 'cryptography', 'firewalls', 'kali linux',
  'aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'terraform',
  'ansible', 'jenkins', 'ci/cd', 'devops', 'serverless', 'lambda', 'ec2', 's3',
  'infrastructure as code', 'helm', 'istio', 'microservices',
  'solar', 'wind energy', 'renewable energy', 'pvyst', 'energy storage', 'smart grid',
  'carbon footprint', 'sustainability', 'autocad', 'matlab', 'energy modeling',
  'javascript', 'typescript', 'react', 'node.js', 'express', 'vue', 'angular',
  'html', 'css', 'mongodb', 'postgresql', 'mysql', 'graphql', 'rest api', 'git',
  'java', 'c++', 'c#', 'golang', 'rust', 'scala', 'spark', 'linux', 'bash',
  'agile', 'scrum', 'project management', 'communication', 'leadership'
];

export const SKILL_CATEGORIES = {
  'AI/ML': ['Machine learning','Deep learning','Tensorflow','Pytorch','Keras','Scikit-learn','Nlp','Natural language processing','Computer vision','Neural network','Cnn','Rnn','Transformer','Bert','Gpt','Llm','Large language model','Mlops','Feature engineering','Prompt engineering','Opencv','Yolo','Hugging face','Langchain'],
  'Data Science': ['Python','R','Sql','Pandas','Numpy','Matplotlib','Seaborn','Jupyter','Tableau','Power bi','Apache spark','Hadoop','Kafka','Airflow','Dbt','Data engineering','Etl','Data pipeline','Statistics','Analytics'],
  'Cybersecurity': ['Cybersecurity','Penetration testing','Ethical hacking','Nmap','Metasploit','Wireshark','Siem','Soc','Zero trust','Cloud security','Network security','Threat intelligence','Incident response','Cryptography','Firewalls','Kali linux'],
  'Cloud': ['Aws','Azure','Gcp','Google cloud','Docker','Kubernetes','Terraform','Ansible','Jenkins','Ci/cd','Devops','Serverless','Lambda','Ec2','S3','Infrastructure as code','Helm','Istio','Microservices'],
  'Green Energy': ['Solar','Wind energy','Renewable energy','Pvyst','Energy storage','Smart grid','Carbon footprint','Sustainability','Autocad','Matlab','Energy modeling'],
  'Web Dev': ['Javascript','Typescript','React','Node.js','Express','Vue','Angular','Html','Css','Mongodb','Postgresql','Mysql','Graphql','Rest api','Git']
};

export const ROADMAP_TEMPLATES = {
  'Machine Learning': {
    skillName: 'Machine Learning', sector: 'AI/ML', totalWeeks: 16, difficulty: 'Intermediate',
    prerequisites: ['Python', 'Statistics', 'Linear Algebra'],
    outcomeJobs: ['ML Engineer', 'Data Scientist', 'AI Researcher'],
    steps: [
      { week: 1, title: 'Python & Math Foundations', description: 'Brush up on Python, NumPy, statistics & linear algebra', skills: ['Python', 'NumPy', 'Statistics'], resources: [{ name: 'Python for Data Science', type: 'Course', url: 'https://coursera.org' }, { name: 'Khan Academy Linear Algebra', type: 'Video', url: 'https://khanacademy.org' }] },
      { week: 2, title: 'Data Manipulation', description: 'Learn Pandas & data preprocessing techniques', skills: ['Pandas', 'Data Cleaning', 'EDA'], resources: [{ name: 'Pandas Documentation', type: 'Article', url: 'https://pandas.pydata.org' }] },
      { week: 3, title: 'Supervised Learning - Regression', description: 'Linear regression, polynomial regression, regularization', skills: ['Linear Regression', 'Scikit-learn'], resources: [{ name: 'ML Crash Course (Google)', type: 'Course', url: 'https://developers.google.com/machine-learning/crash-course' }] },
      { week: 4, title: 'Supervised Learning - Classification', description: 'Logistic regression, SVM, KNN, Decision Trees', skills: ['Classification', 'SVM', 'Decision Trees'], resources: [{ name: 'Classification Algorithms', type: 'Video', url: 'https://coursera.org' }] },
      { week: 5, title: 'Model Evaluation', description: 'Cross-validation, metrics, bias-variance tradeoff', skills: ['Model Evaluation', 'Cross-validation'], resources: [{ name: 'Model Evaluation Guide', type: 'Article', url: 'https://scikit-learn.org' }] },
      { week: 6, title: 'Ensemble Methods', description: 'Random Forests, Gradient Boosting, XGBoost', skills: ['Random Forest', 'XGBoost', 'Ensemble Methods'], resources: [{ name: 'XGBoost Documentation', type: 'Article', url: 'https://xgboost.readthedocs.io' }] },
      { week: 7, title: 'Unsupervised Learning', description: 'K-Means, PCA, Dimensionality Reduction', skills: ['Clustering', 'PCA', 'K-Means'], resources: [{ name: 'Unsupervised ML Course', type: 'Course', url: 'https://coursera.org' }] },
      { week: 8, title: 'Neural Networks Basics', description: 'Perceptrons, activation functions, backpropagation', skills: ['Neural Networks', 'Deep Learning'], resources: [{ name: 'Neural Networks & Deep Learning', type: 'Course', url: 'https://deeplearning.ai' }] },
      { week: 9, title: 'Deep Learning with TensorFlow', description: 'Build and train deep neural networks', skills: ['TensorFlow', 'Keras'], resources: [{ name: 'TensorFlow Tutorials', type: 'Article', url: 'https://tensorflow.org' }] },
      { week: 10, title: 'Convolutional Neural Networks', description: 'Image classification, object detection', skills: ['CNN', 'Computer Vision'], resources: [{ name: 'CNN Explainer', type: 'Article', url: 'https://poloclub.github.io/cnn-explainer/' }] },
      { week: 11, title: 'Natural Language Processing', description: 'Text preprocessing, word embeddings, BERT', skills: ['NLP', 'BERT', 'Transformers'], resources: [{ name: 'HuggingFace NLP Course', type: 'Course', url: 'https://huggingface.co/learn' }] },
      { week: 12, title: 'MLOps Fundamentals', description: 'Model deployment, monitoring, CI/CD for ML', skills: ['MLOps', 'Docker', 'API'], resources: [{ name: 'MLOps Zoomcamp', type: 'Course', url: 'https://github.com/DataTalksClub/mlops-zoomcamp' }] },
      { week: 13, title: 'Capstone Project', description: 'Build an end-to-end ML project', skills: ['Project', 'Portfolio'], resources: [{ name: 'Kaggle Competitions', type: 'Practice', url: 'https://kaggle.com' }] }
    ]
  },
  'Cybersecurity': {
    skillName: 'Cybersecurity', sector: 'Cybersecurity', totalWeeks: 14, difficulty: 'Intermediate',
    prerequisites: ['Networking Basics', 'Linux', 'Python'],
    outcomeJobs: ['Security Analyst', 'Penetration Tester', 'SOC Analyst'],
    steps: [
      { week: 1, title: 'Networking Fundamentals', description: 'TCP/IP, OSI model, DNS, HTTP', skills: ['Networking', 'TCP/IP'], resources: [{ name: 'CompTIA Network+', type: 'Course', url: 'https://comptia.org' }] },
      { week: 2, title: 'Linux for Security', description: 'Linux CLI, file permissions, bash', skills: ['Linux', 'Bash'], resources: [{ name: 'Linux Command Line', type: 'Course', url: 'https://linuxcommand.org' }] },
      { week: 3, title: 'Security Fundamentals', description: 'CIA triad, authentication, encryption', skills: ['Cryptography', 'Authentication'], resources: [{ name: 'Google Cybersecurity Certificate', type: 'Certification', url: 'https://coursera.org' }] },
      { week: 4, title: 'Threat Landscape', description: 'Malware, attack vectors, social engineering', skills: ['Threat Intelligence', 'Malware Analysis'], resources: [{ name: 'MITRE ATT&CK', type: 'Article', url: 'https://attack.mitre.org' }] },
      { week: 5, title: 'Network Security', description: 'Firewalls, IDS/IPS, VPNs', skills: ['Network Security', 'Firewalls'], resources: [{ name: 'Wireshark Tutorial', type: 'Video', url: 'https://youtube.com' }] },
      { week: 6, title: 'Web Application Security', description: 'OWASP Top 10, XSS, SQL injection', skills: ['Web Security', 'OWASP'], resources: [{ name: 'OWASP Testing Guide', type: 'Article', url: 'https://owasp.org' }] },
      { week: 7, title: 'Penetration Testing', description: 'Recon, scanning, exploitation', skills: ['Penetration Testing', 'Kali Linux', 'Nmap'], resources: [{ name: 'TryHackMe', type: 'Practice', url: 'https://tryhackme.com' }] },
      { week: 8, title: 'SIEM & SOC Operations', description: 'Log analysis, SIEM tools', skills: ['SIEM & SOC', 'Log Analysis'], resources: [{ name: 'Splunk Training', type: 'Course', url: 'https://education.splunk.com' }] },
      { week: 9, title: 'Cloud Security', description: 'AWS/Azure security, IAM', skills: ['Cloud Security', 'IAM'], resources: [{ name: 'AWS Security Training', type: 'Course', url: 'https://aws.amazon.com/training' }] },
      { week: 10, title: 'Zero Trust Architecture', description: 'Zero trust principles', skills: ['Zero Trust Security'], resources: [{ name: 'NIST Zero Trust', type: 'Article', url: 'https://nist.gov' }] },
      { week: 11, title: 'Incident Response', description: 'IR process, forensics', skills: ['Incident Response', 'Digital Forensics'], resources: [{ name: 'SANS IR', type: 'Article', url: 'https://sans.org' }] },
      { week: 12, title: 'Certifications Prep', description: 'Security+, CEH prep', skills: ['CompTIA Security+', 'CEH'], resources: [{ name: 'CompTIA Study Guide', type: 'Course', url: 'https://comptia.org' }] },
      { week: 13, title: 'CTF Practice', description: 'Capture The Flag competitions', skills: ['Ethical Hacking', 'CTF'], resources: [{ name: 'HackTheBox', type: 'Practice', url: 'https://hackthebox.com' }] }
    ]
  },
  'Data Science': {
    skillName: 'Data Science', sector: 'Data Science', totalWeeks: 14, difficulty: 'Intermediate',
    prerequisites: ['Python or R', 'Basic Statistics'],
    outcomeJobs: ['Data Scientist', 'Data Analyst', 'Data Engineer'],
    steps: [
      { week: 1, title: 'Python & R Basics', description: 'Core programming for data science', skills: ['Python', 'R'], resources: [{ name: 'Python for Everybody', type: 'Course', url: 'https://coursera.org' }] },
      { week: 2, title: 'Statistics & Probability', description: 'Descriptive stats, distributions', skills: ['Statistics', 'Probability'], resources: [{ name: 'Statistics for DS', type: 'Course', url: 'https://coursera.org' }] },
      { week: 3, title: 'Data Wrangling', description: 'Pandas, data cleaning', skills: ['Pandas', 'Data Cleaning'], resources: [{ name: 'Data Cleaning with Pandas', type: 'Course', url: 'https://datacamp.com' }] },
      { week: 4, title: 'Data Visualization', description: 'Matplotlib, Seaborn, Plotly', skills: ['Matplotlib', 'Seaborn', 'Tableau'], resources: [{ name: 'Data Viz with Python', type: 'Course', url: 'https://coursera.org' }] },
      { week: 5, title: 'SQL & Databases', description: 'SQL queries, joins, NoSQL', skills: ['SQL', 'PostgreSQL', 'MongoDB'], resources: [{ name: 'SQL for Data Analysis', type: 'Course', url: 'https://datacamp.com' }] },
      { week: 6, title: 'Machine Learning for DS', description: 'ML algorithms applied to DS', skills: ['Machine Learning', 'Scikit-learn', 'Feature Engineering'], resources: [{ name: 'Applied ML in Python', type: 'Course', url: 'https://coursera.org' }] },
      { week: 7, title: 'Big Data with Spark', description: 'Apache Spark for large-scale data', skills: ['Apache Spark', 'PySpark'], resources: [{ name: 'Spark with Python', type: 'Course', url: 'https://udemy.com' }] },
      { week: 8, title: 'Data Engineering', description: 'ETL pipelines, Airflow', skills: ['Data Engineering', 'Airflow', 'ETL'], resources: [{ name: 'DE Zoomcamp', type: 'Course', url: 'https://github.com/DataTalksClub/data-engineering-zoomcamp' }] },
      { week: 9, title: 'Real-time Analytics', description: 'Kafka, streaming data', skills: ['Real-time Analytics', 'Kafka'], resources: [{ name: 'Kafka for Beginners', type: 'Course', url: 'https://udemy.com' }] },
      { week: 10, title: 'Business Intelligence', description: 'Tableau, Power BI', skills: ['Business Intelligence', 'Power BI', 'Tableau'], resources: [{ name: 'Tableau Specialist', type: 'Certification', url: 'https://tableau.com' }] },
      { week: 11, title: 'A/B Testing', description: 'Statistical testing, experiments', skills: ['A/B Testing', 'Statistics'], resources: [{ name: 'Experiment Guide', type: 'Article', url: 'https://experimentguide.com' }] },
      { week: 12, title: 'Capstone Project', description: 'End-to-end DS project', skills: ['Portfolio', 'Project'], resources: [{ name: 'Kaggle Datasets', type: 'Practice', url: 'https://kaggle.com/datasets' }] }
    ]
  },
  'Cloud': {
    skillName: 'Cloud Computing', sector: 'Cloud', totalWeeks: 12, difficulty: 'Intermediate',
    prerequisites: ['Linux Basics', 'Networking', 'Programming'],
    outcomeJobs: ['Cloud Engineer', 'DevOps Engineer', 'Platform Engineer'],
    steps: [
      { week: 1, title: 'Cloud Fundamentals', description: 'IaaS, PaaS, SaaS overview', skills: ['Cloud Concepts', 'AWS'], resources: [{ name: 'AWS Cloud Practitioner', type: 'Certification', url: 'https://aws.amazon.com/training' }] },
      { week: 2, title: 'Linux & Networking', description: 'Linux admin, networking', skills: ['Linux', 'Networking'], resources: [{ name: 'Linux Fundamentals', type: 'Course', url: 'https://linux.org' }] },
      { week: 3, title: 'AWS Core Services', description: 'EC2, S3, VPC, IAM, RDS', skills: ['AWS', 'EC2', 'S3', 'IAM'], resources: [{ name: 'AWS Free Tier', type: 'Practice', url: 'https://aws.amazon.com/free' }] },
      { week: 4, title: 'Docker & Containers', description: 'Containerization, Dockerfile', skills: ['Docker', 'Containers'], resources: [{ name: 'Docker Tutorial', type: 'Article', url: 'https://docs.docker.com/get-started' }] },
      { week: 5, title: 'Kubernetes', description: 'Container orchestration', skills: ['Kubernetes', 'K8s'], resources: [{ name: 'K8s the Hard Way', type: 'Article', url: 'https://github.com/kelseyhightower/kubernetes-the-hard-way' }] },
      { week: 6, title: 'Infrastructure as Code', description: 'Terraform, Ansible', skills: ['Terraform', 'Infrastructure as Code', 'Ansible'], resources: [{ name: 'Terraform Getting Started', type: 'Article', url: 'https://developer.hashicorp.com/terraform/tutorials' }] },
      { week: 7, title: 'CI/CD Pipelines', description: 'Jenkins, GitHub Actions', skills: ['CI/CD', 'Jenkins', 'GitHub Actions'], resources: [{ name: 'GitHub Actions Docs', type: 'Article', url: 'https://docs.github.com/en/actions' }] },
      { week: 8, title: 'Serverless Computing', description: 'AWS Lambda, API Gateway', skills: ['Serverless Computing', 'Lambda'], resources: [{ name: 'Serverless Framework', type: 'Article', url: 'https://www.serverless.com' }] },
      { week: 9, title: 'Cloud Security', description: 'Security groups, encryption', skills: ['Cloud Security', 'IAM'], resources: [{ name: 'AWS Security Best Practices', type: 'Article', url: 'https://aws.amazon.com/security' }] },
      { week: 10, title: 'Monitoring & Observability', description: 'CloudWatch, Prometheus, Grafana', skills: ['Monitoring', 'Prometheus', 'Grafana'], resources: [{ name: 'Prometheus Setup', type: 'Article', url: 'https://prometheus.io/docs' }] },
      { week: 11, title: 'Solutions Architect Prep', description: 'Architecture patterns', skills: ['AWS Solutions Architecture'], resources: [{ name: 'AWS SA Associate', type: 'Certification', url: 'https://aws.amazon.com/certification' }] },
      { week: 12, title: 'Capstone: Deploy a Full App', description: 'Deploy microservices app', skills: ['Portfolio', 'Microservices'], resources: [{ name: 'AWS Sample Projects', type: 'Project', url: 'https://aws.amazon.com/getting-started/hands-on' }] }
    ]
  },
  'Green Energy': {
    skillName: 'Green Energy', sector: 'Green Energy', totalWeeks: 12, difficulty: 'Beginner',
    prerequisites: ['Physics', 'Engineering Basics', 'Mathematics'],
    outcomeJobs: ['Solar Engineer', 'Energy Consultant', 'Smart Grid Specialist'],
    steps: [
      { week: 1, title: 'Energy Fundamentals', description: 'Types of energy, efficiency', skills: ['Energy Basics'], resources: [{ name: 'Energy Systems', type: 'Course', url: 'https://edx.org' }] },
      { week: 2, title: 'Solar Energy Basics', description: 'PV effect, solar cells', skills: ['Solar PV Design'], resources: [{ name: 'Solar Fundamentals', type: 'Course', url: 'https://edx.org' }] },
      { week: 3, title: 'PV System Design', description: 'System sizing, components', skills: ['Solar PV Design', 'PVsyst'], resources: [{ name: 'PVsyst Tutorial', type: 'Video', url: 'https://youtube.com' }] },
      { week: 4, title: 'Wind Energy', description: 'Turbine types, Betz limit', skills: ['Wind Energy Engineering'], resources: [{ name: 'Wind Energy Science', type: 'Course', url: 'https://edx.org' }] },
      { week: 5, title: 'Energy Storage', description: 'Battery tech, grid storage', skills: ['Energy Storage Systems'], resources: [{ name: 'Battery Storage', type: 'Course', url: 'https://coursera.org' }] },
      { week: 6, title: 'Smart Grid Technology', description: 'Grid modernization, IoT', skills: ['Smart Grid Technology'], resources: [{ name: 'Smart Grid', type: 'Course', url: 'https://coursera.org' }] },
      { week: 7, title: 'Carbon Accounting', description: 'GHG protocols, LCA', skills: ['Carbon Footprint Analysis'], resources: [{ name: 'Carbon Accounting', type: 'Course', url: 'https://edx.org' }] },
      { week: 8, title: 'Energy Modeling (MATLAB)', description: 'Simulation, optimization', skills: ['MATLAB', 'Energy Modeling'], resources: [{ name: 'MATLAB for Engineers', type: 'Course', url: 'https://mathworks.com/learn' }] },
      { week: 9, title: 'AutoCAD', description: 'Technical drawings', skills: ['AutoCAD'], resources: [{ name: 'AutoCAD Fundamentals', type: 'Course', url: 'https://autodesk.com/certification' }] },
      { week: 10, title: 'Project Management', description: 'Energy project planning', skills: ['Project Management'], resources: [{ name: 'PMP Basics', type: 'Course', url: 'https://pmi.org' }] },
      { week: 11, title: 'Policy & Economics', description: 'Incentives, ROI, financing', skills: ['Energy Economics'], resources: [{ name: 'RE Finance', type: 'Course', url: 'https://coursera.org' }] },
      { week: 12, title: 'Capstone Project', description: 'Design a solar microgrid', skills: ['Portfolio', 'Project'], resources: [{ name: 'NREL Tools', type: 'Practice', url: 'https://nrel.gov/analysis/tools.html' }] }
    ]
  }
};

export const SKILL_TOPICS = {
  'Machine Learning': [
    { name: 'Python Fundamentals', subtopics: ['Variables & Data Types', 'Functions & Classes', 'File Handling', 'NumPy Arrays', 'Pandas DataFrames'] },
    { name: 'Statistics & Math', subtopics: ['Mean, Median, Mode', 'Standard Deviation', 'Probability Distributions', 'Hypothesis Testing', 'Linear Algebra Basics'] },
    { name: 'Data Preprocessing', subtopics: ['Handling Missing Values', 'Feature Scaling', 'Encoding Categorical Data', 'Train/Test Split', 'Data Pipelines'] },
    { name: 'Supervised Learning', subtopics: ['Linear Regression', 'Logistic Regression', 'Decision Trees', 'Random Forest', 'SVM'] },
    { name: 'Model Evaluation', subtopics: ['Accuracy, Precision, Recall', 'F1 Score', 'ROC-AUC Curve', 'Cross-Validation', 'Confusion Matrix'] },
    { name: 'Deep Learning', subtopics: ['Neural Network Architecture', 'Activation Functions', 'Backpropagation', 'TensorFlow Basics', 'Keras Sequential API'] },
    { name: 'NLP Basics', subtopics: ['Text Preprocessing', 'Word Embeddings', 'BERT Introduction', 'Transformers Overview', 'Sentiment Analysis'] },
    { name: 'MLOps', subtopics: ['Model Versioning', 'Docker for ML', 'REST API with Flask', 'CI/CD for ML', 'Model Monitoring'] }
  ],
  'Cybersecurity': [
    { name: 'Networking Basics', subtopics: ['OSI Model', 'TCP/IP Stack', 'DNS & HTTP/HTTPS', 'Subnetting', 'Packet Analysis with Wireshark'] },
    { name: 'Linux Security', subtopics: ['File Permissions', 'User Management', 'Bash Scripting', 'Log Analysis', 'Process Monitoring'] },
    { name: 'Threat Intelligence', subtopics: ['Types of Malware', 'MITRE ATT&CK', 'Social Engineering', 'Phishing Detection', 'Dark Web Monitoring'] },
    { name: 'Penetration Testing', subtopics: ['Reconnaissance (Nmap)', 'Vulnerability Scanning', 'Exploitation Basics', 'Post-Exploitation', 'Report Writing'] },
    { name: 'Web Security', subtopics: ['OWASP Top 10', 'SQL Injection', 'XSS Attacks', 'CSRF Prevention', 'Burp Suite Basics'] },
    { name: 'Cloud Security', subtopics: ['IAM Best Practices', 'Security Groups', 'Encryption at Rest', 'CloudTrail Logging', 'Zero Trust Principles'] },
    { name: 'SIEM & SOC', subtopics: ['Log Collection', 'Alert Triage', 'Splunk Basics', 'Incident Response Process', 'Playbook Creation'] },
    { name: 'Certifications', subtopics: ['CompTIA Security+ Topics', 'CEH Domains', 'CISSP Overview', 'Practice Labs (TryHackMe)', 'CTF Challenges'] }
  ],
  'Data Science': [
    { name: 'Python for Data Science', subtopics: ['Jupyter Notebooks', 'Pandas Basics', 'NumPy Operations', 'Data Visualization (Matplotlib)', 'Seaborn Plots'] },
    { name: 'Statistics', subtopics: ['Descriptive Statistics', 'Inferential Statistics', 'Bayesian Thinking', 'A/B Testing', 'Regression Analysis'] },
    { name: 'SQL & Databases', subtopics: ['SELECT Queries', 'JOINs', 'Aggregations & GROUP BY', 'Window Functions', 'Query Optimization'] },
    { name: 'Machine Learning', subtopics: ['Feature Engineering', 'Model Selection', 'Hyperparameter Tuning', 'Ensemble Methods', 'Model Deployment'] },
    { name: 'Big Data', subtopics: ['Apache Spark Basics', 'PySpark DataFrame API', 'Kafka Fundamentals', 'Hadoop Overview', 'Data Lake Concepts'] },
    { name: 'Data Engineering', subtopics: ['ETL Pipeline Design', 'Apache Airflow DAGs', 'Data Warehousing (dbt)', 'Data Quality Checks', 'Orchestration Tools'] },
    { name: 'Business Intelligence', subtopics: ['Tableau Basics', 'Power BI Reports', 'Dashboard Design', 'KPI Definition', 'Storytelling with Data'] },
    { name: 'Real-time Analytics', subtopics: ['Streaming vs Batch', 'Kafka Streams', 'Real-time Dashboards', 'Event-driven Architecture', 'Latency Optimization'] }
  ],
  'Cloud': [
    { name: 'Cloud Concepts', subtopics: ['IaaS vs PaaS vs SaaS', 'Cloud Providers Overview', 'Shared Responsibility Model', 'Cloud Economics', 'Multi-cloud Strategy'] },
    { name: 'AWS Core Services', subtopics: ['EC2 Instances', 'S3 Storage', 'VPC Networking', 'IAM Roles & Policies', 'RDS Databases'] },
    { name: 'Docker', subtopics: ['Dockerfile Syntax', 'Image Building', 'Container Networking', 'Docker Compose', 'Registry & Push/Pull'] },
    { name: 'Kubernetes', subtopics: ['Pods & Deployments', 'Services & Ingress', 'ConfigMaps & Secrets', 'Helm Charts', 'Cluster Autoscaling'] },
    { name: 'Infrastructure as Code', subtopics: ['Terraform Basics', 'HCL Syntax', 'State Management', 'Modules & Variables', 'Ansible Playbooks'] },
    { name: 'CI/CD', subtopics: ['GitHub Actions Workflow', 'Jenkins Pipeline', 'Automated Testing', 'Blue-Green Deployment', 'Feature Flags'] },
    { name: 'Cloud Security', subtopics: ['IAM Best Practices', 'Security Groups', 'Secrets Management', 'CloudTrail & Logging', 'Compliance Frameworks'] },
    { name: 'Monitoring', subtopics: ['CloudWatch Alarms', 'Prometheus Setup', 'Grafana Dashboards', 'Distributed Tracing', 'SLOs & SLAs'] }
  ],
  'Green Energy': [
    { name: 'Solar Energy Fundamentals', subtopics: ['Photovoltaic Effect', 'Solar Cell Types', 'Solar Irradiance', 'Panel Efficiency', 'Temperature Coefficients'] },
    { name: 'PV System Design', subtopics: ['System Sizing', 'String Configuration', 'Inverter Selection', 'PVsyst Simulation', 'Safety Standards'] },
    { name: 'Wind Energy', subtopics: ['Wind Turbine Types', 'Betz Limit', 'Wind Site Assessment', 'Capacity Factor', 'Grid Integration'] },
    { name: 'Energy Storage', subtopics: ['Battery Chemistry Basics', 'Li-ion vs LFP', 'State of Charge', 'BMS Systems', 'Grid-scale Storage'] },
    { name: 'Smart Grid', subtopics: ['Smart Meters', 'Demand Response', 'SCADA Systems', 'Grid Stability', 'EV Integration'] },
    { name: 'Carbon Accounting', subtopics: ['GHG Protocol Basics', 'Scope 1, 2, 3 Emissions', 'Life Cycle Assessment', 'Carbon Credits', 'Net Zero Pathways'] },
    { name: 'Engineering Tools', subtopics: ['AutoCAD Drawings', 'MATLAB Simulations', 'Energy Modeling Software', 'Load Flow Analysis', 'Technical Reporting'] },
    { name: 'Project Management', subtopics: ['EPC Contracts', 'Feasibility Studies', 'ROI & IRR Calculations', 'Regulatory Approvals', 'O&M Planning'] }
  ]
};
