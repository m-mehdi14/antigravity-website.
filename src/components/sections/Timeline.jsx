import styles from "./Timeline.module.css";

export default function Timeline() {
  const steps = [
    {
      id: "01",
      title: "Install in seconds",
      code: "npm install -g antigravity",
      description: "One command installs the CLI, runtime, and local dev environment."
    },
    {
      id: "02",
      title: "Define your routes",
      code: `app.route('/api/users', () => ({\n  status: 'ok'\n}))`,
      description: "Declare routes, middleware, and configs in clean TypeScript or plain JS."
    },
    {
      id: "03",
      title: "Test at warp speed",
      code: "ag dev",
      description: "Local dev server with hot reload, live logs, and edge simulation built in."
    },
    {
      id: "04",
      title: "Deploy everywhere",
      code: "ag deploy --target=global",
      description: "One command. 200 regions. Zero downtime rollout."
    }
  ];

  return (
    <section id="docs" className={styles.timelineSection}>
      <div className="container">
        <div className={`animate-on-scroll ${styles.header}`}>
          <span className={styles.eyebrow}>HOW IT WORKS</span>
          <h2 className={styles.heading}>From zero to global in seconds.</h2>
          <p className={styles.subtext}>
            We reimagined the deployment lifecycle. It just works.
          </p>
        </div>

        <div className={styles.timelineContainer}>
          <div className={styles.centerLine}></div>
          
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`animate-on-scroll ${styles.timelineStep} ${index % 2 === 0 ? styles.stepLeft : styles.stepRight}`}
            >
              <div className={styles.dot}></div>
              <div className={styles.stepContent}>
                <div className={styles.stepBackgroundNumber}>{step.id}</div>
                <div className={styles.stepForeground}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <div className={styles.codeBlock}>
                    <pre><code>{step.code}</code></pre>
                  </div>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
