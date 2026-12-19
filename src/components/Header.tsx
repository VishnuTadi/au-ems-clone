/* Exact replica of the original portal header markup. */
export default function Header() {
  return (
    <header className="header" style={{ marginBottom: 15 }}>
      <div className="header-main container">
        <h1 className="logo col-md-6 col-sm-12">
          <a href="/login">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              id="logo"
              src="/assets/images/aucoe_logo.png"
              alt="Logo"
              width={360}
              height={103}
            />
          </a>
        </h1>
        <div className="logo col-md-3 col-sm-12" style={{ marginTop: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/logo_ems.png"
            alt="au_ems"
            width={200}
            height={66}
          />
        </div>
        <div className="info col-md-6 col-sm-12">
          <ul className="menu-top navbar-right hidden-xs"></ul>
        </div>
      </div>
      <nav className="main-nav" role="navigation">
        <div className="container">
          <div className="navbar-header">
            <button
              className="navbar-toggle"
              type="button"
              data-toggle="collapse"
              data-target="#navbar-collapse"
            >
              <span className="sr-only">Toggle navigation</span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
            </button>
          </div>
          <div className="navbar-collapse collapse" id="navbar-collapse">
            <ul className="nav navbar-nav"></ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
