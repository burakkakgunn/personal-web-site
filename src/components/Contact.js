import React, { Component } from "react";
import { Fade } from "react-awesome-reveal";
import { trackEvent } from "../utils/analytics";

class Contact extends Component {
  constructor(props) {
    super(props);
    this.state = {
      contactName: "",
      contactSubject: "",
      contactMessage: "",
      errorMessage: "",
      mailtoHref: "",
      submitted: false,
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event) {
    const { name, value } = event.target;
    this.setState({
      [name]: value,
      errorMessage: "",
      submitted: false,
    });
  }

  handleSubmit(event) {
    event.preventDefault();

    const recipient = (this.props.data?.email || "").trim();
    const name = this.state.contactName.trim();
    const subjectInput = this.state.contactSubject.trim();
    const message = this.state.contactMessage.trim();

    if (!name || !message) {
      this.setState({
        errorMessage: "Please fill in your name and message.",
        submitted: false,
      });
      return;
    }

    if (!recipient) {
      this.setState({
        errorMessage: "Recipient email address is not configured.",
        submitted: false,
      });
      return;
    }

    const subject = subjectInput || `Website Contact from ${name}`;
    // Use CRLF (\r\n -> %0D%0A) and encodeURIComponent (%20 for spaces)
    // so both macOS (Apple Mail) and Windows (Outlook/Mail) preserve formatting.
    const body = [`Name: ${name}`, "", message].join("\r\n");

    const mailtoHref = `mailto:${recipient}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    if (mailtoHref.length > 1900) {
      this.setState({
        errorMessage:
          "Your message is too long for a direct mail app link. Please shorten it or email directly.",
        submitted: false,
      });
      return;
    }

    this.setState({
      errorMessage: "",
      mailtoHref,
      submitted: true,
    });

    trackEvent("contact_mailto", {
      has_subject: Boolean(subjectInput),
    });

    window.location.href = mailtoHref;
  }

  render() {
    if (!this.props.data) return null;

    const name = this.props.data.name;
    const street = this.props.data.address.street;
    const city = this.props.data.address.city;
    const state = this.props.data.address.state;
    const zip = this.props.data.address.zip;
    const email = this.props.data.email;
    const message = this.props.data.contactmessage;
    const {
      contactName,
      contactSubject,
      contactMessage,
      errorMessage,
      mailtoHref,
      submitted,
    } = this.state;

    return (
      <section id="contact">
        <Fade bottom duration={1000}>
          <div className="row section-head">
            <div className="two columns header-col">
              <h1>
                <span>Get In Touch.</span>
              </h1>
            </div>

            <div className="ten columns">
              <p className="lead">{message}</p>
            </div>
          </div>
        </Fade>

        <div className="row">
          <div className="eight columns">
            <form
              id="contactForm"
              name="contactForm"
              onSubmit={this.handleSubmit}
              noValidate
            >
              <fieldset>
                <div>
                  <label htmlFor="contactName">
                    Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    size="35"
                    id="contactName"
                    name="contactName"
                    value={contactName}
                    onChange={this.handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contactSubject">Subject</label>
                  <input
                    type="text"
                    size="35"
                    id="contactSubject"
                    name="contactSubject"
                    value={contactSubject}
                    onChange={this.handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="contactMessage">
                    Message <span className="required">*</span>
                  </label>
                  <textarea
                    cols="50"
                    rows="15"
                    id="contactMessage"
                    name="contactMessage"
                    value={contactMessage}
                    onChange={this.handleChange}
                    required
                  ></textarea>
                </div>

                <div>
                  <button type="submit" className="submit">
                    Submit
                  </button>
                </div>
              </fieldset>
            </form>

            {errorMessage && (
              <div id="message-warning" style={{ display: "block" }}>
                <i className="fa fa-exclamation-triangle"></i>
                {errorMessage}
              </div>
            )}

            {submitted && (
              <div id="message-success" style={{ display: "block" }}>
                <i className="fa fa-check"></i>
                Your mail app should open with your message ready to send.{" "}
                {mailtoHref && (
                  <a href={mailtoHref}>Click here to open it again</a>
                )}{" "}
                or send directly to <a href={`mailto:${email}`}>{email}</a>.
                <br />
              </div>
            )}
          </div>
            <aside className="four columns footer-widgets">
              <div className="widget widget_contact">
                <h4>Address and Email</h4>
                <p className="address">
                  {name}
                  <br />
                  {street} <br />
                  {city}, {state} {zip}
                  <br />
                  <span>{email}</span>
                </p>
              </div>

              <div className="widget widget_quote">
                <h4 className="widget-title">Quotes</h4>
                <ul id="quotes">
                  <li>
                    <span>
                    I never learned from a man who agreed with me.
                    </span>
                  </li>
                  <li>
                    <span>
                    I am still learning.
                    </span>
                  </li>
                </ul>
              </div>
            </aside>
        </div>
      </section>
    );
  }
}

export default Contact;
