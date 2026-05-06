function Header() {
  const headerStyle = {
    backgroundColor: '#0066cc',
    padding: 0,
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  };

  const headerContainerStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px 30px',
    gap: '30px',
  };

  const logoStyle = {
    flexShrink: 0,
    minWidth: '150px',
  };

  const logoTextStyle = {
    fontSize: '24px',
    fontWeight: 700,
    color: 'white',
    letterSpacing: '2px',
    display: 'block',
  };

  const searchContainerStyle = {
    flex: 1,
    maxWidth: '400px',
    display: 'flex',
    backgroundColor: 'white',
    borderRadius: '25px',
    overflow: 'hidden',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
  };

  const searchInputStyle = {
    flex: 1,
    border: 'none',
    padding: '12px 20px',
    fontSize: '14px',
    outline: 'none',
    color: '#333',
    fontFamily: 'inherit',
  };

  const searchBtnStyle = {
    background: 'none',
    border: 'none',
    padding: '0 15px',
    cursor: 'pointer',
    color: '#0066cc',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    transition: 'color 0.3s ease',
  };

  const navMenuStyle = {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
  };

  const navListStyle = {
    listStyle: 'none',
    display: 'flex',
    gap: '30px',
    margin: 0,
    padding: 0,
  };

  const navLinkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '15px',
    fontWeight: 500,
    transition: 'opacity 0.3s ease',
    position: 'relative',
  };

  const headerIconsStyle = {
    display: 'flex',
    gap: '15px',
    flexShrink: 0,
  };

  const iconBtnStyle = {
    background: 'rgba(255, 255, 255, 0.2)',
    border: 'none',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    transition: 'all 0.3s ease',
    position: 'relative',
  };

  const cartCountStyle = {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: '#ff6b35',
    color: 'white',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    fontWeight: 700,
  };

  return (
    <>
      <style>{`
        @media (max-width: 1024px) {
          .header-container {
            flex-wrap: wrap;
            gap: 15px;
            padding: 12px 20px;
          }
          .logo-text {
            font-size: 20px;
          }
          .search-container {
            max-width: 300px;
            order: 3;
            flex-basis: 100%;
          }
          .nav-list {
            gap: 20px;
            font-size: 13px;
          }
        }

        @media (max-width: 768px) {
          .header-container {
            padding: 10px 15px;
            gap: 10px;
          }
          .logo-text {
            font-size: 18px;
          }
          .nav-list {
            gap: 15px;
            font-size: 12px;
          }
          .search-container {
            max-width: none;
            flex-basis: 100%;
          }
          .header-icons {
            gap: 10px;
          }
          .icon-btn {
            width: 35px;
            height: 35px;
            font-size: 16px;
          }
        }

        @media (max-width: 480px) {
          .header-container {
            flex-direction: column;
            padding: 10px;
            gap: 8px;
          }
          .logo {
            width: 100%;
            text-align: center;
          }
          .search-container {
            width: 100%;
          }
          .nav-menu {
            width: 100%;
          }
          .nav-list {
            width: 100%;
            justify-content: space-around;
            gap: 5px;
          }
          .nav-list a {
            font-size: 11px;
          }
          .header-icons {
            width: 100%;
            justify-content: space-around;
          }
        }

        .nav-list a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: white;
          transition: width 0.3s ease;
        }

        .nav-list a:hover::after {
          width: 100%;
        }

        .nav-list a:hover {
          opacity: 0.8;
        }

        .search-btn:hover {
          color: #0052a3;
        }

        .icon-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }
      `}</style>

      <header style={headerStyle}>
        <div className="header-container" style={headerContainerStyle}>
          {/* Logo */}
          <div className="logo" style={logoStyle}>
            <span className="logo-text" style={logoTextStyle}>TECH SHOP</span>
          </div>

          {/* Search Bar */}
          <div className="search-container" style={searchContainerStyle}>
            <input 
              type="text" 
              placeholder="Search for products..." 
              style={searchInputStyle}
            />
            <button className="search-btn" style={searchBtnStyle}>
              <span>🔍</span>
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="nav-menu" style={navMenuStyle}>
            <ul className="nav-list" style={navListStyle}>
              <li><a href="#home" style={navLinkStyle}>Home</a></li>
              <li><a href="#products" style={navLinkStyle}>Products</a></li>
              <li><a href="#about" style={navLinkStyle}>About</a></li>
              <li><a href="#contact" style={navLinkStyle}>Contact</a></li>
            </ul>
          </nav>

          {/* Right Icons */}
          <div className="header-icons" style={headerIconsStyle}>
            <button className="icon-btn" style={iconBtnStyle}>
              <span>❤️</span>
            </button>
            <button className="icon-btn" style={iconBtnStyle}>
              <span>🛒</span>
              <span style={cartCountStyle}>0</span>
            </button>
            <button className="icon-btn" style={iconBtnStyle}>
              <span>👤</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
