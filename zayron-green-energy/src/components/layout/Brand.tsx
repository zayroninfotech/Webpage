import { Link } from "react-router-dom";
export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Zayron Green Energy Private Limited home">
      <img className="company-logo" src="/zayron-logo.jpg" alt="Zayron Green Energy Private Limited" width={1600} height={533} />
    </Link>
  );
}
