
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import DashboardShell from "../components/DashboardShell";
import api from "../api";

export default function ModulePage() {
  const { module } = useParams();
  const navigate = useNavigate();

  const [labTests, setLabTests] = useState([]);
  const [labOrders, setLabOrders] = useState([]);

  const [providers, setProviders] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);

  const [patientId, setPatientId] = useState("");
  const [labTestId, setLabTestId] = useState("");

  const [providerForm, setProviderForm] = useState({
    providerName: "",
    contactNumber: "",
    email: "",
    address: "",
  });

  const [policyForm, setPolicyForm] = useState({
    providerId: "",
    patientId: "",
    policyNumber: "",
    policyType: "",
    coverageAmount: "",
    startDate: "",
    endDate: "",
    status: "Active",
  });

  const [claimForm, setClaimForm] = useState({
    patientId: "",
    policyId: "",
    claimNumber: "",
    claimAmount: "",
    claimDate: "",
    description: "",
    status: "Pending",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const moduleName = module
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const isLaboratory = module === "laboratory";
  const isInsurance = module === "insurance";

  // LABORATORY

  const fetchLaboratoryData = async () => {
    try {
      setLoading(true);
      setError("");

      const [testsResponse, ordersResponse] = await Promise.all([
        api.get("/api/lab-tests"),
        api.get("/api/lab-orders"),
      ]);

      setLabTests(testsResponse.data);
      setLabOrders(ordersResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load Laboratory data."
      );
    } finally {
      setLoading(false);
    }
  };

  const createLabOrder = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      await api.post("/api/lab-orders", {
        patientId: Number(patientId),
        labTestId: Number(labTestId),
        orderDate: new Date().toISOString().split("T")[0],
        status: "Pending",
        result: "Awaiting test",
      });

      setMessage("Lab order created successfully!");
      setPatientId("");
      setLabTestId("");

      await fetchLaboratoryData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create lab order."
      );
    }
  };

  // INSURANCE

  const fetchInsuranceData = async () => {
    try {
      setLoading(true);
      setError("");

      const [providersResponse, policiesResponse, claimsResponse] =
        await Promise.all([
          api.get("/api/insurance-providers"),
          api.get("/api/insurance-policies"),
          api.get("/api/insurance-claims"),
        ]);

      setProviders(providersResponse.data);
      setPolicies(policiesResponse.data);
      setClaims(claimsResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load Insurance data."
      );
    } finally {
      setLoading(false);
    }
  };

  const createProvider = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      await api.post("/api/insurance-providers", providerForm);

      setMessage("Insurance provider created successfully!");

      setProviderForm({
        providerName: "",
        contactNumber: "",
        email: "",
        address: "",
      });

      await fetchInsuranceData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create insurance provider."
      );
    }
  };

  const createPolicy = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      await api.post("/api/insurance-policies", {
        ...policyForm,
        providerId: Number(policyForm.providerId),
        patientId: Number(policyForm.patientId),
        coverageAmount: Number(policyForm.coverageAmount),
      });

      setMessage("Insurance policy created successfully!");

      setPolicyForm({
        providerId: "",
        patientId: "",
        policyNumber: "",
        policyType: "",
        coverageAmount: "",
        startDate: "",
        endDate: "",
        status: "Active",
      });

      await fetchInsuranceData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create insurance policy."
      );
    }
  };

  const createClaim = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      await api.post("/api/insurance-claims", {
        ...claimForm,
        patientId: Number(claimForm.patientId),
        policyId: Number(claimForm.policyId),
        claimAmount: Number(claimForm.claimAmount),
      });

      setMessage("Insurance claim created successfully!");

      setClaimForm({
        patientId: "",
        policyId: "",
        claimNumber: "",
        claimAmount: "",
        claimDate: "",
        description: "",
        status: "Pending",
      });

      await fetchInsuranceData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create insurance claim."
      );
    }
  };

  useEffect(() => {
    if (isLaboratory) {
      fetchLaboratoryData();
    }

    if (isInsurance) {
      fetchInsuranceData();
    }
  }, [isLaboratory, isInsurance]);

  return (
    <DashboardShell role={localStorage.getItem("role") || "user"}>
      <div className="dashboard-welcome">
        <div>
          <span className="eyebrow">MEDICONNECT WORKSPACE</span>
          <h2>{moduleName}</h2>
          <p>
            {isLaboratory
              ? "Manage laboratory tests and patient lab orders."
              : isInsurance
                ? "Manage insurance providers, policies and claims."
                : "This module workspace is ready for service integration."}
          </p>
        </div>
      </div>

      {loading && <p>Loading data...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* LABORATORY MODULE */}

      {isLaboratory && (
        <div>
          <h3>Available Lab Tests</h3>

          <button
            className="btn btn-primary-main mb-3"
            onClick={fetchLaboratoryData}
          >
            Refresh Data
          </button>

          {labTests.length === 0 ? (
            <p>No lab tests available.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Test Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Active</th>
                  </tr>
                </thead>
                <tbody>
                  {labTests.map((test) => (
                    <tr key={test.id}>
                      <td>{test.id}</td>
                      <td>{test.testName}</td>
                      <td>{test.description}</td>
                      <td>{test.price}</td>
                      <td>{String(test.active)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <hr />

          <h3>Create Lab Order</h3>

          <form onSubmit={createLabOrder}>
            <div className="mb-3">
              <label className="form-label">Patient ID</label>
              <input
                type="number"
                className="form-control"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                required
                min="1"
                placeholder="Enter Patient ID"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Select Lab Test</label>
              <select
                className="form-select"
                value={labTestId}
                onChange={(e) => setLabTestId(e.target.value)}
                required
              >
                <option value="">Select a test</option>
                {labTests.map((test) => (
                  <option key={test.id} value={test.id}>
                    {test.testName} - {test.price}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary-main"
            >
              Create Lab Order
            </button>
          </form>

          <hr />

          <h3>Lab Orders</h3>

          {labOrders.length === 0 ? (
            <p>No lab orders found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Patient ID</th>
                    <th>Lab Test ID</th>
                    <th>Order Date</th>
                    <th>Status</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {labOrders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.patientId}</td>
                      <td>{order.labTestId}</td>
                      <td>{order.orderDate}</td>
                      <td>{order.status}</td>
                      <td>{order.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* INSURANCE MODULE */}

      {isInsurance && (
        <div>
          <button
            className="btn btn-primary-main mb-3"
            onClick={fetchInsuranceData}
          >
            Refresh Insurance Data
          </button>

          <hr />

          {/* PROVIDERS */}

          <h3>Insurance Providers</h3>

          {providers.length === 0 ? (
            <p>No insurance providers found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Provider Name</th>
                    <th>Contact</th>
                    <th>Email</th>
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {providers.map((provider) => (
                    <tr key={provider.id}>
                      <td>{provider.id}</td>
                      <td>{provider.providerName}</td>
                      <td>{provider.contactNumber}</td>
                      <td>{provider.email}</td>
                      <td>{provider.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h4>Add Insurance Provider</h4>

          <form onSubmit={createProvider}>
            {[
              ["providerName", "Provider Name"],
              ["contactNumber", "Contact Number"],
              ["email", "Email"],
              ["address", "Address"],
            ].map(([field, label]) => (
              <div className="mb-3" key={field}>
                <label className="form-label">{label}</label>
                <input
                  className="form-control"
                  value={providerForm[field]}
                  onChange={(e) =>
                    setProviderForm({
                      ...providerForm,
                      [field]: e.target.value,
                    })
                  }
                  required
                />
              </div>
            ))}

            <button className="btn btn-primary-main" type="submit">
              Add Provider
            </button>
          </form>

          <hr />

          {/* POLICIES */}

          <h3>Insurance Policies</h3>

          {policies.length === 0 ? (
            <p>No insurance policies found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Provider ID</th>
                    <th>Patient ID</th>
                    <th>Policy Number</th>
                    <th>Type</th>
                    <th>Coverage</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {policies.map((policy) => (
                    <tr key={policy.id}>
                      <td>{policy.id}</td>
                      <td>{policy.providerId}</td>
                      <td>{policy.patientId}</td>
                      <td>{policy.policyNumber}</td>
                      <td>{policy.policyType}</td>
                      <td>{policy.coverageAmount}</td>
                      <td>{policy.startDate}</td>
                      <td>{policy.endDate}</td>
                      <td>{policy.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h4>Add Insurance Policy</h4>

          <form onSubmit={createPolicy}>
            <div className="mb-3">
              <label className="form-label">Provider</label>
              <select
                className="form-select"
                value={policyForm.providerId}
                onChange={(e) =>
                  setPolicyForm({
                    ...policyForm,
                    providerId: e.target.value,
                  })
                }
                required
              >
                <option value="">Select Provider</option>
                {providers.map((provider) => (
                  <option key={provider.id} value={provider.id}>
                    {provider.providerName} (ID: {provider.id})
                  </option>
                ))}
              </select>
            </div>

            {[
              ["patientId", "Patient ID", "number"],
              ["policyNumber", "Policy Number", "text"],
              ["policyType", "Policy Type", "text"],
              ["coverageAmount", "Coverage Amount", "number"],
              ["startDate", "Start Date", "date"],
              ["endDate", "End Date", "date"],
              ["status", "Status", "text"],
            ].map(([field, label, type]) => (
              <div className="mb-3" key={field}>
                <label className="form-label">{label}</label>
                <input
                  type={type}
                  className="form-control"
                  value={policyForm[field]}
                  onChange={(e) =>
                    setPolicyForm({
                      ...policyForm,
                      [field]: e.target.value,
                    })
                  }
                  required
                />
              </div>
            ))}

            <button className="btn btn-primary-main" type="submit">
              Add Policy
            </button>
          </form>

          <hr />

          {/* CLAIMS */}

          <h3>Insurance Claims</h3>

          {claims.length === 0 ? (
            <p>No insurance claims found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Patient ID</th>
                    <th>Policy ID</th>
                    <th>Claim Number</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {claims.map((claim) => (
                    <tr key={claim.id}>
                      <td>{claim.id}</td>
                      <td>{claim.patientId}</td>
                      <td>{claim.policyId}</td>
                      <td>{claim.claimNumber}</td>
                      <td>{claim.claimAmount}</td>
                      <td>{claim.claimDate}</td>
                      <td>{claim.description}</td>
                      <td>{claim.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h4>Add Insurance Claim</h4>

          <form onSubmit={createClaim}>
            {[
              ["patientId", "Patient ID", "number"],
              ["claimNumber", "Claim Number", "text"],
              ["claimAmount", "Claim Amount", "number"],
              ["claimDate", "Claim Date", "date"],
              ["description", "Description", "text"],
              ["status", "Status", "text"],
            ].map(([field, label, type]) => (
              <div className="mb-3" key={field}>
                <label className="form-label">{label}</label>
                <input
                  type={type}
                  className="form-control"
                  value={claimForm[field]}
                  onChange={(e) =>
                    setClaimForm({
                      ...claimForm,
                      [field]: e.target.value,
                    })
                  }
                  required
                />
              </div>
            ))}

            <div className="mb-3">
              <label className="form-label">Policy ID</label>
              <select
                className="form-select"
                value={claimForm.policyId}
                onChange={(e) =>
                  setClaimForm({
                    ...claimForm,
                    policyId: e.target.value,
                  })
                }
                required
              >
                <option value="">Select Policy</option>
                {policies.map((policy) => (
                  <option key={policy.id} value={policy.id}>
                    {policy.policyNumber} (ID: {policy.id})
                  </option>
                ))}
              </select>
            </div>

            <button className="btn btn-primary-main" type="submit">
              Submit Claim
            </button>
          </form>
        </div>
      )}

      {!isLaboratory && !isInsurance && (
        <p>This module workspace is ready for service integration.</p>
      )}

      <button
        className="btn btn-primary-main mt-3"
        onClick={() => navigate("/dashboard")}
      >
        ← Back to Dashboard
      </button>
    </DashboardShell>
  );
}
