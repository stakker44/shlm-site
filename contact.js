const form = document.querySelector("form");
const topic = document.querySelector("#topic");
const incoming = new URLSearchParams(location.search).get("topic");
if (Array.from(topic.options).some(option => option.value === incoming)) {
  topic.value = incoming;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const value = id => document.getElementById(id).value.trim();
  const organization = value("organization");
  const details = [


    `From: ${value("name")} <${value("email")}>`,
  ];
  if (organization) details.push(`Organization or lodge: ${organization}`);
  details.push("", value("message"));
  const draft = document.querySelector("#draft-text");
  draft.value = details.join("\n");
  document.querySelector("#draft").hidden = false;
  document.querySelector("#status").textContent = "If your email app did not open, copy this message and email solidarityhlm@gmail.com.";
  const subject = encodeURIComponent("SHLM — " + topic.selectedOptions[0].text);
  location.href = `mailto:solidarityhlm@gmail.com?subject=${subject}&body=${encodeURIComponent(draft.value)}`;
});
form.querySelector("button").disabled = false;
