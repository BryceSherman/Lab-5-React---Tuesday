export default function Header({ welcomeText }) {
  return (
    <header>
      <h1>{welcomeText}</h1>

      <nav>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Employee Management</a></li>
        </ul>
      </nav>
    </header>
  );
}