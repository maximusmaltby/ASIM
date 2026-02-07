# AI Societal Impact Monitor (ASIM)

A comprehensive real-time monitoring dashboard that tracks and analyzes the societal impact of artificial intelligence across multiple dimensions including economic effects, public sentiment, safety incidents, regulatory developments, and industry adoption.

![ASIM Dashboard](https://img.shields.io/badge/Status-Active-green) ![License](https://img.shields.io/badge/License-MIT-blue) ![Python](https://img.shields.io/badge/Python-3.8+-blue) ![Node.js](https://img.shields.io/badge/Node.js-14+-green) ![React](https://img.shields.io/badge/React-18+-61DAFB)

## Features

### Real-Time Data Analytics
- **Economic Impact Tracking**: Monitor job displacement and creation trends using World Bank unemployment data
- **AI Investment Analysis**: Track public and private sector AI investment trends (billions USD)
- **Safety Incident Monitoring**: Real-time tracking of AI-related safety incidents, bias reports, and privacy violations
- **Industry Adoption Metrics**: Sector-by-sector analysis of AI adoption rates across healthcare, finance, retail, manufacturing, and more
- **Regulatory Developments**: Monitor AI regulation activity across major global regions (EU, USA, UK, China, Canada, Australia)

### Sentiment Analysis
- **Public Opinion Tracking**: NLTK VADER-powered sentiment analysis across key sectors:
  - Healthcare
  - Employment
  - Education
  - Privacy
  - Governance
  - Transportation
- **News-Based Intelligence**: Real-time Google News analysis for trend detection

### Interactive Dashboard
- **Multi-Chart Visualizations**: Bar charts, line charts, area charts, and pie charts using Recharts
- **Policy Framework Comparison**: Evaluate effectiveness of different national AI governance approaches
- **Smart Alerts System**: Automated alerts for significant developments with severity levels (High/Medium/Low)
- **Dark Mode Support**: Full dark/light theme compatibility
- **Responsive Design**: Optimized for desktop and mobile viewing

## Architecture

ASIM uses a three-tier architecture:

```
┌─────────────────────────────────────┐
│   React Frontend (Port 5173)        │
│   - Dashboard UI                    │
│   - Data Visualization              │
│   - User Interactions               │
└──────────────┬──────────────────────┘
               │
               │ HTTP Requests
               ▼
┌─────────────────────────────────────┐
│   Node.js Backend (Port 3001)       │
│   - API Gateway                     │
│   - Request Routing                 │
│   - CORS Handling                   │
└──────────────┬──────────────────────┘
               │
               │ Data Fetch
               ▼
┌─────────────────────────────────────┐
│   Python Analytics (Port 5000)      │
│   - World Bank API Integration      │
│   - SerpAPI Google News Search      │
│   - NLTK Sentiment Analysis         │
│   - Data Aggregation & Caching      │
└─────────────────────────────────────┘
```

### Technology Stack

**Frontend (asim-dashboard)**
- React 18+ with Hooks
- Recharts for data visualization
- Lucide React for icons
- Tailwind CSS for styling
- Vite for build tooling

**Backend (asim-backend)**
- Node.js with Express
- Axios for HTTP requests
- CORS middleware

**Analytics Engine (asim-analytics)**
- Python 3.8+
- Flask for REST API
- NLTK for sentiment analysis
- SerpAPI for Google News integration
- World Bank API for economic data
- 1-hour intelligent caching system

## Prerequisites

- **Python** 3.8 or higher
- **Node.js** 14.0 or higher
- **npm** 6.0 or higher
- **SerpAPI Key** (for Google News search)

## Installation

### Option 1: Quick Start (Recommended)

1. **Clone the repository**
```bash
git clone <repository-url>
cd asim
```

2. **Configure SerpAPI Key**

Open `asim-analytics/main.py` and replace the placeholder with your actual SerpAPI key:
```python
SERPAPI_KEY = "your_serpapi_key_here"
```

Get your free API key at: [https://serpapi.com/](https://serpapi.com/)

3. **Run the installer**
```bash
prodrun.bat
```

This will:
- Install all Python dependencies (Flask, NLTK, SerpAPI, etc.)
- Install all Node.js dependencies for backend and frontend
- Start all three services concurrently
- Open the dashboard in your default browser

### Option 2: Development Mode

For development with auto-reload:

```bash
devrun.bat
```

This starts each service in a separate terminal window for easier debugging.

### Option 3: Manual Installation

**Install Python dependencies:**
```bash
cd asim-analytics
pip install Flask flask-cors requests google-search-results nltk
python -c "import nltk; nltk.download('vader_lexicon')"
cd ..
```

**Install Backend dependencies:**
```bash
cd asim-backend
npm install
cd ..
```

**Install Frontend dependencies:**
```bash
cd asim-dashboard
npm install
cd ..
```

**Start all services:**

Terminal 1 (Python Analytics):
```bash
cd asim-analytics
python main.py
```

Terminal 2 (Node.js Backend):
```bash
cd asim-backend
node App.js
```

Terminal 3 (React Frontend):
```bash
cd asim-dashboard
npm run dev
```

## Usage

### Accessing the Dashboard

Once all services are running, navigate to:
```
http://localhost:5173
```

### Dashboard Views

1. **Dashboard View**: Main overview with all key metrics and visualizations
   - Economic impact trends
   - Public opinion sentiment analysis
   - AI investment trends
   - Safety incident tracking
   - Industry adoption rates
   - Regulatory activity
   - Policy framework comparison

2. **Reports View**: Generate custom reports by:
   - Selecting report type
   - Choosing date range
   - Exporting data

3. **Alerts View**: Real-time alerts with severity indicators

### Understanding the Data

**Economic Impact**
- Job displacement rates derived from World Bank unemployment data
- Job creation estimates based on inverse unemployment trends and news sentiment

**Public Opinion**
- Sentiment scores (Positive/Neutral/Negative percentages)
- Analyzed using NLTK VADER on recent Google News headlines
- Sector-specific analysis for targeted insights

**Safety Incidents**
- Monthly tracking of AI-related incidents
- Categorized by type: Bias Reports, Privacy Violations, Safety Failures
- Derived from news article analysis

**Investment Trends**
- Historical and current AI investment data
- Public vs. Private sector breakdown
- Trend analysis based on news coverage and funding announcements

**Industry Adoption**
- Adoption rates by sector (0-100%)
- Technology maturity levels
- Growth indicators

**Regulatory Developments**
- Activity levels by region (Low/Moderate/High/Very High)
- Number of active regulations
- Last update timestamps

## Configuration

### Data Refresh Rate

The Python analytics engine uses intelligent caching with a 1-hour refresh cycle. To modify:

```python
# In asim-analytics/main.py
CACHE_DURATION_SECONDS = 3600  # Change to desired seconds
```

### API Endpoints

**Python Analytics Engine** (Port 5000)
- `GET /get-data` - Returns all dashboard data (cached for 1 hour)

**Node.js Backend** (Port 3001)
- `GET /` - Server status check
- `GET /api/dashboard-data` - Proxies request to Python engine

**React Frontend** (Port 5173)
- Served by Vite dev server in development
- Build with `npm run build` for production

### Customizing Search Queries

Modify the news search queries in `asim-analytics/main.py`:

```python
# Example: Customize job creation analysis
creation_headlines = search_real_google_news("AI job creation new opportunities employment")
```

## Troubleshooting

### Common Issues

**"Cannot Connect to Server" Error**
- Ensure all three services are running
- Check that ports 3001, 5000, and 5173 are not in use
- Verify firewall settings

**"SERPAPI_KEY is not set" Error**
- Make sure you've replaced the placeholder API key in `main.py`
- Verify the key is valid at [serpapi.com](https://serpapi.com/)

**NLTK Data Not Found**
- Run: `python -c "import nltk; nltk.download('vader_lexicon')"`

**Ports Already in Use**
- Change ports in respective configuration files:
  - Python: `main.py` (line 448)
  - Node.js: `App.js` (line 11)
  - React: `vite.config.js`

**No Data Displayed**
- Check browser console for errors
- Verify Python analytics engine is fetching data successfully
- Check terminal output for API connection issues

## Data Sources

- **World Bank API**: Historical unemployment and economic indicators
- **Google News (via SerpAPI)**: Real-time news analysis for trend detection
- **NLTK VADER**: Sentiment analysis of news headlines
- **Static Data**: Policy frameworks and regulatory information

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- World Bank for providing open economic data APIs
- SerpAPI for Google News search capabilities
- NLTK team for sentiment analysis tools
- Recharts team for excellent visualization library

**Note**: This dashboard is for educational and research purposes. The data presented combines real-world APIs with analytical estimations and should not be used as the sole basis for policy or business decisions. Always verify critical information with primary sources.