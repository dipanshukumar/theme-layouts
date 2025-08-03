import React from 'react';
import { useTheme } from './ThemeContext';
import { themes } from './themes';
import styles from './ThemeSwitcher.module.css';

const ThemeSwitcher: React.FC = () => {
  const { currentTheme, setTheme } = useTheme();

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Theme</h3>
      <div className={styles.options}>
        {Object.entries(themes).map(([key, theme]) => (
          <button
            key={key}
            className={`${styles.option} ${
              currentTheme === key ? styles.optionActive : ''
            }`}
            onClick={() => setTheme(key)}
            style={{
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              color: theme.colors.text,
            }}
          >
            <div
              className={styles.preview}
              style={{
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.border,
              }}
            >
              <div
                className={styles.accent}
                style={{ backgroundColor: theme.colors.accent }}
              />
              <div
                className={styles.primary}
                style={{ backgroundColor: theme.colors.primary }}
              />
            </div>
            <span>{theme.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemeSwitcher; 