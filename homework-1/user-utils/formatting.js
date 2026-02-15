function FixName(name) {
  const trimmed = name.trim().toLowerCase();

  const firstletter = name[0].toUppercase();
  const rest = name.slice(1);

  return firstletter + rest;
}

function maskMail(email) {
  const parts = email.split("@");
  const username = parts[0];
  const domain = parts[1];

  const firstletter = username[0];
  const hidden = "*****";

  return firstletter + hidden + "@" + domain;
}

MediaSourceHandle.exports = {
  FixName,
  maskMail,
};
