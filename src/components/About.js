import React from 'react';

export default function About(props) {
  const sectionStyle = {
    color: props.theme.text,
    backgroundColor: props.theme.boxBg,
    borderRadius: '10px',
    padding: '24px',
  };

  return (
    <section className="py-5">
      <h1 className="mb-3" style={{ color: props.theme.text }}>About Us</h1>

      <div className="container" style={sectionStyle}>
        <div className="row">
          <div className="col-md-5">
            <span style={{ opacity: 0.7 }}>Our Story</span>
            <p className="lead">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
            </p>
          </div>
          <div className="col-md-6 offset-md-1">
            <p className="lead">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
            </p>
            <p className="lead">
              ullamco laboris nisi ut a Lorem ipsum dolor sit amet,consectetur adipiscing eli ncididunt ullamco laboris nisi ut a Lorem ipsum dolor sit amet,consectetur adipiscing el Lorem ipsum dolor sit amet,consectetur adipiscing eli ncididunt ullamco laboris nisi ut a Lorem ipsum dolor sit amet,consectetur adipiscing el.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}