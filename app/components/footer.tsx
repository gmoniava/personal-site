export default function Footer() {
  return (
    <footer className="mt-8 mb-12 text-neutral-600 dark:text-neutral-300">
      <p>
        © {new Date().getFullYear()} MIT License for code. Content licensed under{" "}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-blue-600 dark:text-blue-400"
        >
          CC BY 4.0
        </a>
        .
      </p>
    </footer>
  );
}
