import { jwtDecode } from "jwt-decode";

const token = localStorage.getItem("token");
const ROLE = token ? jwtDecode(token).role : null;
export {ROLE};
