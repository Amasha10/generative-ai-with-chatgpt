const ACCESS_KEY = "access_token";

export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY) || sessionStorage.getItem("access_token_session") || null;
}

export function setAccessToken(token, remember = true) {
  if (remember) {
    localStorage.setItem(ACCESS_KEY, token);
  } else {
    sessionStorage.setItem("access_token_session", token);
  }
}

export function clearAccessToken() {
  localStorage.removeItem(ACCESS_KEY);
  sessionStorage.removeItem("access_token_session");
}