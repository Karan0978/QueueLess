function Features() {
  const features = [
    {
      title: "Digital Token",
      description:
        "Get a digital queue token without standing in a physical line.",
    },
    {
      title: "Live Queue Tracking",
      description:
        "Track your current position and see how many people are ahead of you.",
    },
    {
      title: "Smart Notifications",
      description:
        "Know when your turn is approaching so you can manage your time better.",
    },
  ];

  return (
    <section className="features">
      <div className="features-heading">
        <p>WHY QUEUELESS?</p>
        <h2>Everything you need to manage your waiting time.</h2>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;