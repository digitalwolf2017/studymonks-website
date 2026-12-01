"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import React from "react";
import { Button } from "@mui/material";
import PopupForm from "../component/PopupForm";
import { useAuth } from "@/auth/AuthContext";
import { useRouter } from "next/navigation";

function Header() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [navCollapse, setNavCollapse] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const { isLoggedIn, user } = useAuth();
  const router = useRouter();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleLoginClick = () => {
    if (isLoggedIn) {
      if (user?.type === 1 || user?.account_type === 1) {
        router.push("/admin/dashboard");
      } else {
        router.push("/student/dashboard");
      }
    } else {
      router.push("/student/login");
    }
  };
  return (
    <header>
      <section className="sticky-navbar">
        <div className="navbars">
          <div className="container">
            <nav className="navbar navbar-expand-lg">
              <div className="container-fluid">
                <Link className="navbar-brand" href="/">
                  <Image
                    src="/assets/img/logos.png"
                    alt="Study Monk"
                    width={160}
                    height={50}
                  />
                </Link>

                <button
                  className="navbar-toggler"
                  type="button"
                  onClick={() => setNavCollapse((prev) => !prev)}
                  aria-controls="navbarSupportedContent"
                  aria-expanded={navCollapse}
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>

                <div
                  className={`collapse navbar-collapse ${navCollapse ? "show" : ""}`}
                  id="navbarSupportedContent"
                >
                  <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                      <Link
                        className="nav-link"
                        href="/"
                        onClick={() => setNavCollapse(false)}
                      >
                        Home
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        className="nav-link"
                        href="/our-story"
                        onClick={() => setNavCollapse(false)}
                      >
                        Our Story
                      </Link>
                    </li>
                    <li
                      className={`nav-item dropdown custom-dropdown ${dropdownOpen ? "show" : ""}`}
                      ref={dropdownRef}
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <a
                        className={`nav-link dropdown-toggle ${dropdownOpen ? "show" : ""}`}
                        href="#"
                        role="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setDropdownOpen((prev) => !prev);
                        }}
                        aria-expanded={dropdownOpen}
                      >
                        The Cambridge Pathway
                      </a>
                      <ul
                        className={`dropdown-menu vbgf ${dropdownOpen ? "show" : ""}`}
                        data-bs-popper="static"
                        style={{
                          display: dropdownOpen ? "block" : "none",
                        }}
                      >
                        <li>
                          <Link
                            className="dropdown-item"
                            href="/cambridge-primary"
                            onClick={() => {
                              setDropdownOpen(false);
                              setNavCollapse(false);
                            }}
                          >
                            Cambridge Primary
                          </Link>
                        </li>
                        <li>
                          <Link
                            className="dropdown-item"
                            href="/cambridge-lower-secondary"
                            onClick={() => {
                              setDropdownOpen(false);
                              setNavCollapse(false);
                            }}
                          >
                            Cambridge Lower Secondary
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="nav-item">
                      <Link
                        className="nav-link"
                        href="/mentors"
                        onClick={() => setNavCollapse(false)}
                      >
                        Our Mentors
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        className="nav-link"
                        href="/"
                        onClick={() => setNavCollapse(false)}
                      >
                        Resource Hub
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        className="nav-link"
                        href="/career"
                        onClick={() => setNavCollapse(false)}
                      >
                        Career
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        className="nav-link"
                        href="/plans-and-pricing"
                        onClick={() => setNavCollapse(false)}
                      >
                        Plans & Pricing
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        className="nav-link"
                        href="/faq"
                        onClick={() => setNavCollapse(false)}
                      >
                        FAQ
                      </Link>
                    </li>

                    {/* <li>
                      <Link className="nav-link" href="/login">Login</Link>
                    </li> */}
                  </ul>
                </div>
                {/* <Button className="btn btn-login" type="button"
                    variant="contained"
                    onClick={handleClickOpen} style={{ color: '#fff' }}>
                  <Image src="/assets/img/login.png" alt="Login Icon" width={20} height={20} className="me-2" />
                  Free Trial
                </Button> */}

                <Button
                  className="btn btn-login"
                  type="button"
                  variant="contained"
                  onClick={handleLoginClick}
                  style={{ color: "#fff" }}
                >
                  <Image
                    src="/assets/img/login.png"
                    alt="Login Icon"
                    width={20}
                    height={20}
                    className="me-2"
                  />
                  {isLoggedIn ? "Dashboard" : "Login"}
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </section>
      <PopupForm open={open} handleClose={handleClose} />
    </header>
  );
}

export default Header;
