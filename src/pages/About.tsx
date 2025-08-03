import React from 'react';
import { useTheme } from '../ThemeContext';
import styles from './About.module.css';
import layoutStyles from '../components/Layout.module.css';

const About: React.FC = () => {
  const { theme } = useTheme();

  const renderContent = () => (
    <>
      <section className={styles.aboutSection}>
        <h2 className={styles.aboutSubtitle}>Our Story</h2>
        <p className={styles.aboutText}>
          Hipster was founded with a simple mission: to create beautiful, functional applications 
          that adapt to your style. We believe that technology should be as unique as the people 
          who use it, which is why we've developed a revolutionary theming system that transforms 
          the way you interact with our platform.
        </p>
        <p className={styles.aboutText}>
          Our team of passionate developers and designers work tirelessly to ensure that every 
          pixel, every animation, and every interaction feels just right. We're not just building 
          an app – we're crafting an experience that grows with you.
        </p>
      </section>

      <section className={styles.aboutSection}>
        <h2 className={styles.aboutSubtitle}>Our Team</h2>
        <div className={styles.teamGrid}>
          <div className={styles.teamMember}>
            <div className={styles.memberAvatar}>JD</div>
            <h3>John Doe</h3>
            <p>Lead Developer</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberAvatar}>JS</div>
            <h3>Jane Smith</h3>
            <p>UI/UX Designer</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberAvatar}>MJ</div>
            <h3>Mike Johnson</h3>
            <p>Frontend Engineer</p>
          </div>
        </div>
      </section>
    </>
  );

  switch (theme.layout) {
    case 'sidebar':
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.sidebarLayout}>
            <aside className={layoutStyles.sidebar}>
              <h2>About Us</h2>
              <nav>
                <ul>
                  <li>Our Story</li>
                  <li>Our Mission</li>
                  <li>Our Team</li>
                  <li>Our Values</li>
                  <li>Contact Us</li>
                </ul>
              </nav>
            </aside>
            <main className={layoutStyles.mainContent}>
              <h1 className={styles.aboutTitle}>About Hipster</h1>
              {renderContent()}
            </main>
          </div>
        </div>
      );

    case 'grid':
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.gridLayout}>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemHero}`}>
              <h1 className={styles.aboutTitle}>About Hipster</h1>
              <p>Discover our story and meet the team behind the magic</p>
            </div>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemFeature}`}>
              <h2 className={styles.aboutSubtitle}>Our Story</h2>
              <p className={styles.aboutText}>
                Hipster was founded with a simple mission: to create beautiful, functional applications 
                that adapt to your style.
              </p>
            </div>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemFooter}`}>
              <h2 className={styles.aboutSubtitle}>Our Team</h2>
              <div className={styles.teamGrid}>
                <div className={styles.teamMember}>
                  <div className={styles.memberAvatar}>JD</div>
                  <h3>John Doe</h3>
                  <p>Lead Developer</p>
                </div>
                <div className={styles.teamMember}>
                  <div className={styles.memberAvatar}>JS</div>
                  <h3>Jane Smith</h3>
                  <p>UI/UX Designer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    default: // minimalist
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.minimalistContent}>
            <h1 className={styles.aboutTitle}>About Hipster</h1>
            {renderContent()}
          </div>
        </div>
      );
  }
};

export default About; 