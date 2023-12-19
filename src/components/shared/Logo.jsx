import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/img/main/of_logo.svg";
import { ROUTES } from "@/lib/constants";

export default function Logo() {
  return (
    <Link
      className="d-flex justify-content-center mb-8 d-block"
      href={ROUTES.websiteUrl}
    >
      <Image
        className="zi-2"
        src={logo}
        alt="One Flow Logo"
        style={{ width: "14rem" }}
      />
    </Link>
  );
}
