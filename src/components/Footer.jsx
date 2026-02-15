export default function Footer() {
  const year = new Date().getFullYear();
  return <p>© {year} CodeCraft Labs. All rights reserved.</p>;
}