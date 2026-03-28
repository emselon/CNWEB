import styles from "./contact.module.css";

export default function Contact() {
  return (
    <div className={styles.container}>
      
      <h1 className={styles.title}>Log In</h1>

      <p className={styles.subtitle}>
        We would love to hear from you ☕
      </p>

      <div className={styles.card}>
        <form className={styles.form}>
          
          <input
            type="text"
            placeholder="Your Name"
            className={styles.input}
          />

          <input
            type="email"
            placeholder="Your Email"
            className={styles.input}
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className={styles.textarea}
          />

          <button className={styles.button}>
            Send Message
          </button>

        </form>
      </div>
    </div>
  );
}