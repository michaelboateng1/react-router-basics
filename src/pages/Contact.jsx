const Contact = () => {
  return (
    <main className="container">
      <section>
        <form>
          <div className="input-container">
            <label htmlFor="firstName">First Name: </label>
            <input type="text" id="firstName" name="firstName" placeholder="Enter your first name here..." />
          </div>
          <div className="input-container">
            <label htmlFor="lastName">Last Name: </label>
            <input type="text" id="lastName" name="lastName" placeholder="Enter your last name here..." />
          </div>
          <div className="input-container">
            <label htmlFor="message">Message: </label>
            <textarea name="message" id="message" placeholder="Enter your message here..."></textarea>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Contact;
