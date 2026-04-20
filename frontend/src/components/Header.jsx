import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import NetworkHeartbeat from './NetworkHeartbeat';
import NetworkLogo from './NetworkLogo';
import AddressBadge from './common/AddressBadge';
import Tooltip from './common/Tooltip';
import { useWallet } from '../context/WalletContext';
import { useI18n } from '../context/I18nContext';
import { THEMES } from '../utils/constants';

/**
 * Main application header component.
 * Manages the logo, language selector, theme toggle, and wallet connection state.
 *
 * @param {Object} props - Component props.
 * @param {string} props.theme - Current theme.
 * @param {Function} props.toggleTheme - Function to toggle between themes.
 */
export default function Header({ theme, toggleTheme }) {
  const { address, connectWallet, disconnectWallet } = useWallet();
  const { lang, setLang } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`app-header ${isScrolled ? 'header-scrolled' : ''}`}
      role="banner"
      style={{
        backdropFilter: isScrolled ? 'blur(16px)' : 'blur(0px)',
        backgroundColor: isScrolled ? 'var(--glass-bg-scrolled)' : 'transparent',
        borderBottom: isScrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
        boxShadow: isScrolled ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      <div className="header-content">
        <div
          className="logo"
          role="banner"
          aria-label="Application Logo"
          title="Stacks Clicker V2 Logo"
        >
          <div className="header-left">
            <NetworkLogo />
            <h1 className="header-title" aria-label="Stacks Clicker Version 2 Dashboard">Stacks Clicker V2</h1>
          </div>
        </div>

        <div className="wallet-section" role="group" aria-label="Wallet Connection Utilities">
          <select
            className="language-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Select application language"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="fr">FR</option>
          </select>
          <Tooltip content={`Switch to ${theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK} mode`}>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Toggle to ${theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK} theme`}
              aria-pressed={theme === THEMES.DARK}
              title="Toggle application display theme"
            >
              {theme === THEMES.DARK ? '☀️' : '🌙'}
            </button>
          </Tooltip>

          {address ? (
            <div className="wallet-connected">
              <AddressBadge address={address} />
              <button
                type="button"
                className="btn-logout"
                onClick={disconnectWallet}
                aria-label="Logout"
                title="Logout"
              >
                <span className="logout-icon" aria-hidden="true">🚪</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-connect"
              onClick={connectWallet}
              aria-label="Connect Stacks Wallet"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {
  theme: PropTypes.oneOf(Object.values(THEMES)).isRequired,
  toggleTheme: PropTypes.func.isRequired,
};
