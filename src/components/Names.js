import React, { useState } from 'react';
import './Names.css';

const NamesDisplay = () => {
  const [activeTab, setActiveTab] = useState('atithi');

  const namesData = {
    // गणमान्य अतिथि (Guests)
    atithi: [
      'श्री रविन्द्र जी घोटे',
      'श्री फुलचंद जी मोडक',
      'श्री विकास जी वागड़े (उपसरपंच)',
      'श्री नकुल जी सोलंकी (सचिव)',
      'श्री रामलाल जी मोडक',
      'श्री नरेश खातरकर',
      'डॉ. श्री भाऊराव जी घोटे',
      'डॉ. श्री अशोक नावरी',
      'डॉ. श्री कौशिक',
      'श्री मदन जी मोडक (पटेल)',
      'श्री मनोज नावरी',
      'श्री दौलत जी डेंगे',
      'श्री संतोष जी पाटनकर (शिक्षक)',
      'श्री सतीश मोडक',
      'श्री डालेन्द्र वागड़े',
      'श्री उदयलाल जी मालवीय',
      'श्री भाऊराव जी पाटनकर',
      'श्री अनिल जी वागड़े',
      'श्री रमेश जी डेंगे',
      'श्री चेतराम जी नारे',
      'श्री दिनेश जी डेंगे',
      'श्री सूर्यभान जी वागड़े',
      'श्री यादोराव जी देसाइमुख',
      'श्री योगराज जी रावत',
      'श्री उत्तम जी डेंगे',
      'श्री ओमप्रकाश जी कापसे',
      'श्री मिश्री जी चट्टी',
      'श्री ज्ञानू जी महाजन',
      'श्री सुभाष जी डेंगे',
      'श्री बलवंत जी डेंगे'
    ],

    // सहयोगकर्ता (Supporters)
    sahayogkarta: [
      'श्री केलाश भुरमकर',
      'श्री केलाश झारे',
      'श्री संजू वागड़े',
      'श्री देवाजी साकरे',
      'श्री मनोहर खातरकर',
      'श्री दीपक खातरकर',
      'श्री राजेश खातरकर',
      'श्री वर्षा महाराज',
      'श्री विट्ठल रावत',
      'श्री कमलेश वागड़े',
      'श्री चंदन डेंगे',
      'श्री सलीम खातरे',
      'श्री बाबासाहेब रावत',
      'दीपक डेंगे',
      'दीपक डेंगे',
      'मनोज घोटे',
      'कन्हैया खवाडे',
      'सुनील साकरे',
      'गजेन्द्र पाटनकर',
      'मेहेश पाटनकर',
      'निशेश मोडक',
      'गणपति वागड़े',
      'भोजू मोडक',
      'सुभाष कापसे',
      'ललीत खवाडे',
      'दिनेश बघेले',
      'दीपक खातरकर',
      'श्रावन वागड़े',
      'नारायणा डेंगे',
      'अशोक मोडक',
      'नंदकिशोर गांडे',
      'कर्णील डेंगे'
    ],

    // आयोजन समिति (Organizing Committee)
    samiti: [
      'मनीष भुरमकर',
      'नितेश ठाकरे',
      'संतोष विश्वकर्मा',
      'मनोज गांडे',
      'योगेन्द्र मोडक',
      'प्रवीण मोडक',
      'देवेश मोडक',
      'संकर उदडे',
      'शुभम पुण्डे',
      'गुलशन पुण्डे',
      'विकाश पुण्डे',
      'सुनिल पुण्डे',
      'कुनाल पाटनकर',
      'दुर्गेश रावत',
      'वैभव खातरकर',
      'आयुष खातरकर',
      'तोनेश्वर (टोनी) बघेले',
      'शुभम नारे',
      'प्रमोद गांडे',
      'दिलीप बघेले',
      'दुर्गेश खवाडे',
      'तारेन्द्र नावरी',
      'हितेश भुरमकर',
      'बिशाल खवाडे',
      'राधे लावखाडे',
      'अनुराग खातरकर',
      'पवन गांडे',
      'आम गांडे',
      'पवन दरवई',
      'विजय पटनकर',
      'राज पाटनगे',
      'लोकेश डेंगे',
      'राकेश मोडक',
      'नितेश साकरे',
      'घनश्याम पाटनकर',
      'विनय पाटनकर',
      'सुनिल गांडे',
      'गजेन्द्र पाटनकर',
      'राज मालवीय',
      'राधे पोटगे',
      'दुर्गा डुमरे',
      'शुभम डेंगे',
      'हरीश राठोरे',
      'सचिन धूले',
      'संजय मालवीय',
      'अजय मीगरे',
      'मोहित डेंगे',
      'रविंद्र भुरमकर',
      'हेमन्त पुण्डे',
      'क्रान्तिक रावत',
      'अंकुश मोडक',
      'प्रिंस',
      'तनमय खातरकर',
      'वैदेश वागड़े',
      'अजेश',
      'खुशांक मोडक'
    ],

    // वरिष्ठ खिलाड़ी (Senior Players)
    varishthKhiladi: [
      'तारेन्द्र मोडक',
      'गुनीराम मोडक',
      'मनीष मोडक',
      'भावेश घोटे',
      'महेन्द्र वागड़े',
      'महादेव साकरे',
      'अकलेश मोडक',
      'कमलेश गांडे',
      'राजू मोडक',
      'विनोद मोडक',
      'गोलू महाराज',
      'पंजाब साकरे',
      'सुभाष डेंगे',
      'प्रवीण डेंगे (जीम)',
      'देवेन्द्र डेंगे',
      'बिशाल बाघरी',
      'देवानन्द खातरकर',
      'चन्द्रगोपाल मोडक',
      'गौतम मोडक',
      'कृष्णा मोडक',
      'नरेन्द्र नावरी',
      'हेम्मत डेंगे',
      'सुभाष डेंगे',
      'हेमंत डेंगे',
      'योगेश मोडक',
      'दीपक डेंगे',
      'सतीश उदडे'
    ]
  };

  const getAllNames = () => {
    return [
      ...namesData.atithi,
      ...namesData.sahayogkarta,
      ...namesData.samiti,
      ...namesData.varishthKhiladi
    ];
  };

  const renderNames = (names) => {
    return names.map((name, index) => (
      <div key={index} className="name-tag">
        {name}
      </div>
    ));
  };

  return (
    <section className="names-section">
      <h2 className="section-title">
        <span>🏏</span> हमारी टीम <span>🏏</span>
      </h2>
      <div className="tabs">
       
        <button 
          className={activeTab === 'atithi' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('atithi')}
        >
          अतिथि
        </button>
        <button 
          className={activeTab === 'sahayogkarta' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('sahayogkarta')}
        >
          सहयोगकर्ता
        </button>
        <button 
          className={activeTab === 'samiti' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('samiti')}
        >
          समिति
        </button>
        <button 
          className={activeTab === 'varishth' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('varishth')}
        >
          वरिष्ठ खिलाड़ी
        </button>
      </div>

      <div className="content">
        {activeTab === 'atithi' && (
          <div className="section">
            <h3>गणमान्य अतिथि ({namesData.atithi.length})</h3>
            <div className="names-grid">
              {renderNames(namesData.atithi)}
            </div>
          </div>
        )}

        {activeTab === 'sahayogkarta' && (
          <div className="section">
            <h3>सहयोगकर्ता ({namesData.sahayogkarta.length})</h3>
            <div className="names-grid">
              {renderNames(namesData.sahayogkarta)}
            </div>
          </div>
        )}

        {activeTab === 'samiti' && (
          <div className="section">
            <h3>आयोजन समिति ({namesData.samiti.length})</h3>
            <div className="names-grid">
              {renderNames(namesData.samiti)}
            </div>
          </div>
        )}

        {activeTab === 'varishth' && (
          <div className="section">
            <h3>वरिष्ठ खिलाड़ी ({namesData.varishthKhiladi.length})</h3>
            <div className="names-grid">
              {renderNames(namesData.varishthKhiladi)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default NamesDisplay;
