import React, { useState } from 'react';
import './PersonalConsultation.css';
import skinImage from './assets/consultation/skin.png';
import hairImage from './assets/consultation/hair.png';
import bodyImage from './assets/consultation/body.png';

const consultationData = [
  {
    topic: 'Skin',
    image: skinImage,
    issues: [
      {
        name: 'Acne',
        remedy: 'Cleanse your face twice a day with a gentle cleanser. Apply a topical treatment containing benzoyl peroxide or salicylic acid. Avoid touching your face and picking at pimples.',
        results: 'Reduced inflammation and fewer breakouts within 4-8 weeks.',
      },
      {
        name: 'Dryness',
        remedy: 'Use a hydrating cleanser and a rich moisturizer. Exfoliate once a week to remove dead skin cells. Drink plenty of water.',
        results: 'Softer, smoother, and more hydrated skin.',
      },
    ],
  },
  {
    topic: 'Hair',
    image: hairImage,
    issues: [
      {
        name: 'Hair Loss',
        remedy: 'Use a gentle shampoo and conditioner. Avoid tight hairstyles. Massage your scalp to improve blood circulation. Consider using minoxidil.',
        results: 'Reduced hair fall and potential for new hair growth over several months.',
      },
      {
        name: 'Dandruff',
        remedy: 'Use an anti-dandruff shampoo containing ketoconazole, selenium sulfide, or zinc pyrithione. Shampoo at least twice a week.',
        results: 'Reduced flaking and itching within a few weeks.',
      },
    ],
  },
  {
    topic: 'Body',
    image: bodyImage,
    issues: [
      {
        name: 'Weight Gain',
        remedy: 'Follow a balanced diet and exercise regularly. Aim for at least 30 minutes of moderate-intensity exercise most days of the week. Reduce your intake of processed foods, sugary drinks, and unhealthy fats.',
        results: 'Gradual and sustainable weight loss, improved energy levels, and better overall health.',
      },
      {
        name: 'Cellulite',
        remedy: 'Dry brushing, regular exercise, and a healthy diet can help improve the appearance of cellulite. Some professional treatments like laser therapy may also be effective.',
        results: 'Smoother skin and reduced appearance of cellulite over time.',
      },
    ],
  },
];

function PersonalConsultation() {
  const [selectedTopic, setSelectedTopic] = useState(null);

  return (
    <div className="personal-consultation">
      <h2>Personal Consultation</h2>
      <div className="topics">
        {consultationData.map((topic) => (
          <div key={topic.topic} className="topic" onClick={() => setSelectedTopic(topic)}>
            <img src={topic.image} alt={topic.topic} />
            <h3>{topic.topic}</h3>
          </div>
        ))}
      </div>

      {selectedTopic && (
        <div className="issues">
          <h3>{selectedTopic.topic} Issues</h3>
          {selectedTopic.issues.map((issue) => (
            <div key={issue.name} className="issue">
              <h4>{issue.name}</h4>
              <p><strong>Remedy:</strong> {issue.remedy}</p>
              <p><strong>Results:</strong> {issue.results}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PersonalConsultation;
