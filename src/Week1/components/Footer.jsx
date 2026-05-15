import { Facebook, FacebookIcon, InstagramIcon, LucideFacebook, Twitter, TwitterIcon } from "lucide-react";

function Footer() {
  const footerStyle = {
    backgroundColor: "white",
    color: "#333",
    padding: "50px 30px 20px",
    marginTop: "80px",
    borderTop: "1px solid #e5e5e5",
  };

  const footerContainerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
  };

  const footerContentStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "40px",
    marginBottom: "40px",
  };

  const footerSectionStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  };

  const footerTitleStyle = {
    fontSize: "16px",
    fontWeight: 700,
    color: "#1a1a1a",
    margin: 0,
    paddingBottom: "10px",
    borderBottom: "2px solid #0066cc",
    display: "inline-block",
  };

  const footerTextStyle = {
    fontSize: "14px",
    lineHeight: 1.6,
    margin: 0,
    color: "#666",
  };

  const footerListStyle = {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  };

  const footerLinkStyle = {
    color: "#0066cc",
    textDecoration: "none",
    fontSize: "14px",
    transition: "all 0.3s ease",
    position: "relative",
    paddingLeft: 0,
  };

  const footerContactStyle = {
    fontSize: "13px",
    lineHeight: 1.8,
    margin: 0,
    color: "#666",
  };

  const socialLinksStyle = {
    display: "flex",
    gap: "15px",
    marginTop: "10px",
  };

  const socialIconStyle = {
    width: "35px",
    height: "35px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0066cc",
    color: "white",
    borderRadius: "50%",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: 600,
    transition: "all 0.3s ease",
    border: "none",
    cursor: "pointer",
  };

  const footerBottomStyle = {
    paddingTop: "30px",
    borderTop: "1px solid #333",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
  };

  const footerBottomPStyle = {
    margin: 0,
    fontSize: "13px",
    color: "#666",
  };

  const footerLinksStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  };

  const footerLinkBottomStyle = {
    color: "#0066cc",
    textDecoration: "none",
    fontSize: "13px",
    transition: "color 0.3s ease",
  };

  const dividerStyle = {
    color: "#ccc",
  };

  return (
    <>
      {/* <style>{`
        .footer-list a::before {
          content: '→';
          position: absolute;
          left: -15px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .footer-list a:hover::before {
          opacity: 1;
        }

        .footer-list a:hover {
          color: #0066cc;
          padding-left: 5px;
        }

        .social-icon:hover {
          background-color: #0052a3;
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0, 102, 204, 0.3);
        }

        .footer-links a:hover {
          color: #0066cc;
        }

        .footer-contact strong {
          color: #0066cc;
          font-weight: 600;
        }

        @media (max-width: 1200px) {
          .footer-content {
            grid-template-columns: repeat(3, 1fr);
            gap: 30px;
          }
        }

        @media (max-width: 768px) {
          .footer {
            padding: 40px 20px 15px;
            margin-top: 60px;
          }

          .footer-content {
            grid-template-columns: repeat(2, 1fr);
            gap: 25px;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
            gap: 15px;
          }

          .footer-links {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .footer {
            padding: 30px 15px 10px;
            margin-top: 40px;
          }

          .footer-content {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .footer-title {
            font-size: 14px;
          }

          .footer-text,
          .footer-list a,
          .footer-contact {
            font-size: 12px;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 10px;
          }

          .footer-bottom p {
            font-size: 11px;
          }

          .footer-links {
            gap: 8px;
          }

          .footer-links a,
          .divider {
            font-size: 11px;
          }
        }
      `}</style> */}

      <footer style={footerStyle} className="footer">
        <div style={footerContainerStyle}>
          {/* Footer Top Section */}
          <div className="footer-content" style={footerContentStyle}>
            {/* Company Info */}
            <div style={footerSectionStyle}>
              <h3 className="footer-title" style={footerTitleStyle}>
                About Us
              </h3>
              <p style={footerTextStyle}>
                Welcome to TechShop - Your ultimate destination for premium
                electronics and gadgets.
              </p>
              <div style={socialLinksStyle}>
                <a
                  href="#facebook"
                  className="social-icon"
                  style={socialIconStyle}
                >
                  f
                </a>
                <a
                  href="#twitter"
                  className="social-icon"
                  style={socialIconStyle}
                >
                  <TwitterIcon/>
                </a>
                <a
                  href="#instagram"
                  className="social-icon"
                  style={socialIconStyle}
                >
                  <InstagramIcon/>
                </a>
                <a
                  href="#linkedin"
                  className="social-icon"
                  style={socialIconStyle}
                >
                  in
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div style={footerSectionStyle}>
              <h3 className="footer-title" style={footerTitleStyle}>
                Quick Links
              </h3>
              <ul className="footer-list" style={footerListStyle}>
                <li>
                  <a href="#home" style={footerLinkStyle}>
                    Home
                  </a>
                </li>
                <li>
                  <a href="#products" style={footerLinkStyle}>
                    Products
                  </a>
                </li>
                <li>
                  <a href="#deals" style={footerLinkStyle}>
                    Special Deals
                  </a>
                </li>
                <li>
                  <a href="#new" style={footerLinkStyle}>
                    New Arrivals
                  </a>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div style={footerSectionStyle}>
              <h3 className="footer-title" style={footerTitleStyle}>
                Categories
              </h3>
              <ul className="footer-list" style={footerListStyle}>
                <li>
                  <a href="#headphones" style={footerLinkStyle}>
                    Headphones
                  </a>
                </li>
                <li>
                  <a href="#cameras" style={footerLinkStyle}>
                    Cameras
                  </a>
                </li>
                <li>
                  <a href="#phones" style={footerLinkStyle}>
                    Smartphones
                  </a>
                </li>
                <li>
                  <a href="#accessories" style={footerLinkStyle}>
                    Accessories
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div style={footerSectionStyle}>
              <h3 className="footer-title" style={footerTitleStyle}>
                Support
              </h3>
              <ul className="footer-list" style={footerListStyle}>
                <li>
                  <a href="#help" style={footerLinkStyle}>
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#shipping" style={footerLinkStyle}>
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="#returns" style={footerLinkStyle}>
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#faq" style={footerLinkStyle}>
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div style={footerSectionStyle}>
              <h3 className="footer-title" style={footerTitleStyle}>
                Contact Us
              </h3>
              <p className="footer-contact" style={footerContactStyle}>
                <strong>Email:</strong> info@techshop.com
                <br />
                <strong>Phone:</strong> +1 (555) 123-4567
                <br />
                <strong>Hours:</strong> Mon-Fri 9AM-6PM
              </p>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom" style={footerBottomStyle}>
            <p style={footerBottomPStyle}>
              &copy; 2024 TechShop. All rights reserved.
            </p>
            <div className="footer-links" style={footerLinksStyle}>
              <a href="#privacy" style={footerLinkBottomStyle}>
                Privacy Policy
              </a>
              <span className="divider" style={dividerStyle}>
                |
              </span>
              <a href="#terms" style={footerLinkBottomStyle}>
                Terms & Conditions
              </a>
              <span className="divider" style={dividerStyle}>
                |
              </span>
              <a href="#cookies" style={footerLinkBottomStyle}>
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
