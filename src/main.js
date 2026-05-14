import "./style.css";

document.querySelector("#app").innerHTML = `
  <div class="topbar">
    <div class="brand">
      <div class="brand-logo">△</div>
      <div class="brand-text">GenLayer ConstitutionGuard</div>
    </div>
  </div>

  <div class="container">
    <h1>ConstitutionGuard Frontend</h1>
    <p class="sub">Prepare proposal-verification inputs for the GenLayer contract</p>

    <div class="card">
      <label>Wallet</label>
      <button id="connectBtn">Connect Wallet</button>
      <p id="walletStatus">Wallet: not connected</p>
    </div>

    <div class="card">
      <label>Proposal URL</label>
      <input id="proposalUrl" type="text" placeholder="https://github.com/user/repo" />

      <label>Constitution Rules</label>
      <textarea id="constitutionRules" rows="4" placeholder="Proposal is valid only if it shows a real project, useful implementation detail, and clear alignment with the organization’s stated goals."></textarea>

      <label>Proposer Note</label>
      <textarea id="proposerNote" rows="3" placeholder="Short note about the proposal"></textarea>
    </div>

    <div class="card">
      <label>Studio Demo Flow</label>
      <button id="fillDemoBtn">Fill Demo Values</button>
      <button id="copyRulesBtn">Copy Rules</button>
      <button id="openStudioBtn">Open GenLayer Studio</button>
      <p id="demoStatus">Use this frontend to prepare inputs, then run the real contract in Studio.</p>
    </div>

    <div class="card">
      <label>Prepared Proposal Data</label>
      <button id="previewBtn">Preview Proposal</button>
      <pre id="previewOutput">Preview data will show here...</pre>
    </div>
  </div>
`;

const walletStatus = document.getElementById("walletStatus");
const proposalUrlInput = document.getElementById("proposalUrl");
const constitutionRulesInput = document.getElementById("constitutionRules");
const proposerNoteInput = document.getElementById("proposerNote");
const demoStatus = document.getElementById("demoStatus");
const previewOutput = document.getElementById("previewOutput");

document.getElementById("connectBtn").onclick = async () => {
  try {
    if (!window.ethereum) {
      walletStatus.textContent = "Wallet: no wallet found";
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    walletStatus.textContent = `Wallet: ${accounts[0]}`;
  } catch (err) {
    walletStatus.textContent = `Wallet error: ${err.message}`;
  }
};

document.getElementById("fillDemoBtn").onclick = () => {
  proposalUrlInput.value = "https://github.com/labiletosky/grantguard";
  constitutionRulesInput.value =
    "Proposal is valid only if it shows a real project, useful implementation detail, and clear alignment with the organization’s stated goals.";
  proposerNoteInput.value =
    "This proposal asks for approval based on the linked project evidence.";

  demoStatus.textContent = "Demo values filled.";
};

document.getElementById("copyRulesBtn").onclick = async () => {
  try {
    await navigator.clipboard.writeText(constitutionRulesInput.value || "");
    demoStatus.textContent = "Constitution rules copied.";
  } catch (err) {
    demoStatus.textContent = `Copy error: ${err.message}`;
  }
};

document.getElementById("openStudioBtn").onclick = () => {
  window.open("https://studio.genlayer.com/run-debug", "_blank");
};

document.getElementById("previewBtn").onclick = () => {
  const preview = {
    proposal_url: proposalUrlInput.value.trim(),
    constitution_rules: constitutionRulesInput.value.trim(),
    proposer_note: proposerNoteInput.value.trim(),
  };

  previewOutput.textContent = JSON.stringify(preview, null, 2);
};