const settings={preview:false,endpoint:'',email:'alberto.averna@insel.ch'};
const news=[
['2026','Best Movement Disorders Paper Award','At the Swiss Movement Disorders Symposium in Lucerne, our study of how brain activity shifts during movement received the 2026 Best Movement Disorders Paper Award.',41556550,'urn:li:activity:7501280832901545984'],
['2026','Studying sleep beyond the clinic','We combined four to eight weeks of brain recordings from 18 people with Parkinson’s disease with sleep estimates from wearable devices. We wanted to know how sleep changes the signals that could guide adaptive DBS.',42648906,'urn:li:activity:7500124794017710080'],
['2026','Following brain activity through space','In Brain, we report how activity travels through the subthalamic nucleus during movement and how these spatial changes relate to motor response to levodopa.',41556550,'urn:li:activity:7454488292059721728'],
['2025','Tracking medication cycles at home','Our study in Movement Disorders examined how finely tuned gamma activity tracks medication cycles during everyday life in people with Parkinson’s disease.',40079832,'urn:li:activity:7306271176232697856']
];
const postImages={
  "urn:li:activity:7501280832901545984": [
    "https://media.licdn.com/dms/image/v2/D4D22AQESSgaF1jkO8w/feedshare-shrink_800/B4DaBnikYtKAAc-/0/1788443510933?e=2147483647&v=beta&t=OGFpYmeFJpaWrs9cmdbTE3as_yDBzNA-4x4AwC0MbHs",
    "Best Movement Disorders Paper Award in Lucerne",
    "Gerd Tinkhauser · Reposted by Alberto Averna"
  ],
  "urn:li:activity:7500124794017710080": [
    "https://media.licdn.com/dms/image/v2/D4D22AQEy5HT4aiR2Zw/feedshare-shrink_800/B4DaBHh2moKIAg-/0/1787906452430?e=2147483647&v=beta&t=aK5FR7iWA6NwX5-5bAK23y_UUW600k4y7ycN5yaQugA",
    "Sleep and ambulatory brain recordings"
  ],
  "urn:li:activity:7454488292059721728": [
    "https://media.licdn.com/dms/image/v2/D4D22AQH0xzAQxM-pXA/feedshare-shrink_800/B4DZ3OWF7rG4Ac-/0/1777283391743?e=2147483647&v=beta&t=br1UOAX9NQghMr6tL0EokwV3zbFBNBuz4D2VZt7TzwQ",
    "Spatial propagation of movement-related activity"
  ],
  "urn:li:activity:7306271176232697856": [
    "https://media.licdn.com/dms/image/v2/D4E22AQE1hvLFfAwCJg/feedshare-shrink_800/B4EZWRKbVjG0Ak-/0/1741897185808?e=2147483647&v=beta&t=whsV0LtSf311IcBOsiVqGJW9S-mhKEaDHYnhao7IOnA",
    "Tracking medication cycles at home"
  ]
};
const linkedinPosts=[];
const figures={"31421595": {"src": "figures/31421595.jpg", "number": 1, "alt": "Interface between a biological network and a neuroprosthesis", "license": "by-nc-nd", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6706626/figure/fig1/"}, "34283328": {"src": "figures/34283328.jpg", "number": 6, "alt": "SANTIA workflow for removing recording artefacts", "license": "by", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8292498/figure/Fig6/"}, "35220964": {"src": "figures/35220964.jpg", "number": 1, "alt": "Experimental setup for activity-dependent cortical stimulation", "license": "by", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8883660/figure/Fig1/"}, "35604961": {"src": "figures/35604961.jpg", "number": 1, "alt": "Experimental protocol and local field potential analysis", "license": "by-nc-nd", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9216176/figure/F1/"}, "36241667": {"src": "figures/36241667.jpg", "number": 1, "alt": "Simulation of amplitude and frequency modulation", "license": "by", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9568523/figure/Fig1/"}, "36421904": {"src": "figures/36421904.jpg", "number": 3, "alt": "Experimental setup for communication with a spiking neural network", "license": "by", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9688667/figure/brainsci-12-01578-f003/"}, "36987385": {"src": "figures/36987385.jpg", "number": 1, "alt": "Reconstruction of spectral maps from directional recordings", "license": "by-nc-nd", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7615852/figure/F1/"}, "37285747": {"src": "figures/37285747.jpg", "number": 1, "alt": "Measurement of motor performance across beta frequencies", "license": "by", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7615935/figure/F1/"}, "39753562": {"src": "figures/39753562.jpg", "number": 2, "alt": "Spectral mapping along the subthalamic nucleus", "license": "by", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11698975/figure/Fig2/"}, "40079832": {"src": "figures/40079832.jpg", "number": 1, "alt": "Ambulatory recordings aligned with medication intake", "license": "by-nc-nd", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12089918/figure/mds30160-fig-0001/"}, "41556550": {"src": "figures/41556550.jpg", "number": 1, "alt": "Electrode locations, movement recordings and spatial analysis", "license": "by", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13140544/figure/awag019-F1/"}, "42648906": {"src": "figures/42648906.webp", "number": 1, "alt": "Four weeks of home recordings with implanted electrodes and a wearable device", "license": "by", "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13811384/figure/mds70493-fig-0001/"}};
const openAlexStats={"author": "https://openalex.org/A5087220123", "orcid": "https://orcid.org/0000-0001-9738-1281", "date": "2026-12-20", "works": 51, "citations": 737, "h": 16};
