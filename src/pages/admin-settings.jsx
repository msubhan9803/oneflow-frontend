import { toast } from "react-toastify";
import AddCountyModal from "@/components/admin-settings/AddCountyModal";
import AddOrganizationModal from "@/components/admin-settings/AddOrganizationModal";
import AddTechnicianModal from "@/components/admin-settings/AddTechnicianModal";
import Counties from "@/components/admin-settings/Counties";
import DashboardLayout from "@/components/layout/dashboard";
import ConfirmModal from "@/components/shared/ConfirmModal";
import LoadingScreen from "@/components/shared/LoadingScreen";
import useAllSettings from "@/lib/settings/useAllSettings";
import useUpdateSettings from "@/lib/settings/useUpdateSettings";
import { useState } from "react";

export default function AdminSettings() {
  const {
    data: settings,
    isLoading: settingsLoading,
    refetch: refetchSettings,
  } = useAllSettings();
  const { mutate: updateSettings, isLoading: updatingSettings } =
    useUpdateSettings();

  const [selectedOrganization, setSelectedOrganization] = useState({});
  const [selectedTechnician, setSelectedTechnician] = useState({});

  /**
 * Mesa Water District

Steet 1, Lane 1, Address
	
949-432-1000

gesa@mesawater.com
 */

  /**
 * Luze Garcia
	
239-352-4400

Jimmy Jenkins
	
441-352-4400
 */

  return (
    <DashboardLayout title="Settings - One Flow">
      <div className="content container mb-8">
        <div className="row justify-content-center pt-3 d-nones">
          <div className="col-12 col-sm-12 col-lg-12">
            {/* HEADER */}
            <div className="d-flex mb-5 align-items-center justify-content-between">
              <div>
                <h1 className="display-3 me-2 fw-normal">Settings</h1>
              </div>
            </div>
            {/*  1 RATES & FEES */}
            <Counties />
            {/*  2 ORGANIZATIONS */}
            <div className="col-12 mb-5">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        2
                      </span>
                      <span className="fs-2 text-dark">Organizations</span>
                    </div>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#as_addOrgModal"
                      className="btn btn-sm btn-outline-primary br-100 fs-4 d-none d-sm-block"
                    >
                      <i className="bi bi-plus-lg me-1" />
                      Add organization
                    </a>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#as_addOrgModal"
                      className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex"
                    >
                      <i className="bi bi-plus-lg" />
                    </a>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body table-responsive">
                  <table className="table table-borderless table-nowrap table-align-middle cards-table">
                    <thead>
                      <tr>
                        <th>Name &amp; Address</th>
                        <th>Contact Info</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {settings?.organizationsList?.map((organization) => (
                        <tr key={organization._id}>
                          <td>
                            <div className="d-flex flex-column">
                              <p className="fs-4 mb-0 text-dark">
                                {organization.nameOfOrganization}
                              </p>
                              <p className="table-text text-secondary fs-5">
                                <span>{organization.organizationAddress}</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex flex-column">
                              <a
                                href={`tel:${organization.organizationPhone}`}
                                className="fs-4 mb-0 text-dark text-uppercase"
                              >
                                {organization.organizationPhone}
                              </a>
                              <p className="table-text text-secondary fs-5">
                                <span>{organization.organizationEmail}</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <a
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#update-org-modal"
                              className="fs-6 text-uppercase me-2 text-gray-700"
                              onClick={() =>
                                setSelectedOrganization(organization)
                              }
                            >
                              Edit
                            </a>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#delete-org-modal"
                              onClick={() =>
                                setSelectedOrganization(organization)
                              }
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* End Header */}
              </div>
            </div>
            {/*  3 TECHNICIANS */}
            <section className="col-12 mb-5" id="add-technician">
              <div className="card of-br">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="rd-number me-3 bg-soft-primary p-0">
                        3
                      </span>
                      <span className="fs-2 text-dark">Technicians</span>
                    </div>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#as_addTechModal"
                      className="btn btn-sm btn-outline-primary br-100 fs-4 d-none d-sm-block"
                    >
                      <i className="bi bi-plus-lg me-1" />
                      Add technician
                    </a>
                    <a
                      data-bs-toggle="modal"
                      data-bs-target="#as_addTechModal"
                      className="btn btn-primary btn-icon btn-sm d-sm-none rounded-pill d-flex"
                    >
                      <i className="bi bi-plus-lg" />
                    </a>
                  </div>
                </div>
                {/* Header */}
                <div className="card-body table-responsive">
                  <table className="table table-borderless table-nowrap table-align-middle cards-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {settings?.techniciansList?.map((technician) => (
                        <tr key={technician._id}>
                          <td>
                            <div className="d-flex flex-column">
                              <p className="fs-4 mb-0 text-dark">
                                {technician.technicianName}
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex flex-column">
                              <a
                                href={`tel:${technician.technicianPhone}`}
                                className="fs-4 mb-0 text-dark text-uppercase"
                              >
                                {technician.technicianPhone}
                              </a>
                            </div>
                          </td>
                          <td>
                            <a
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#as_editTechModal"
                              className="fs-6 text-uppercase me-2 text-gray-700"
                            >
                              Edit
                            </a>
                            <a
                              href="#"
                              className="fs-6 text-uppercase text-dark"
                              data-bs-toggle="modal"
                              data-bs-target="#delete-tech-modal"
                              onClick={() => setSelectedTechnician(technician)}
                            >
                              <i className="bi bi-x-circle-fill" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* End Header */}
              </div>
            </section>
          </div>
        </div>
        {/* End Row */}
      </div>

      <LoadingScreen show={settingsLoading} />

      {/* Modals */}
      <AddCountyModal />
      <AddOrganizationModal
        selectedOrganization={selectedOrganization}
        setSelectedOrganization={setSelectedOrganization}
      />
      {/* TODO: Add one here for Edit organization */}
      <ConfirmModal
        message={`Are you sure you want to delete this organization? This action can't be undone.`}
        id="delete-org-modal"
        title="Delete organization?"
        onConfirm={() => {
          updateSettings(
            {
              ...settings,
              organizationsList: settings.organizationsList.filter(
                (org) => org._id !== selectedOrganization._id
              ),
            },
            {
              onSuccess: () => {
                toast.success("Deleted organization successfully");
                document.querySelector("#delete-org-modal-closer").click();
                refetchSettings();
                setSelectedOrganization({});
              },
            }
          );
        }}
        isLoading={updatingSettings}
      />
      <AddTechnicianModal
        selectedTechnician={selectedTechnician}
        setSelectedTechnician={setSelectedTechnician}
      />
      {/* TODO: Add one here for Edit technician */}
      <ConfirmModal
        message={`Are you sure you want to delete this technician? This action can't be undone.`}
        id="delete-tech-modal"
        title="Delete technician?"
        onConfirm={() => {
          updateSettings(
            {
              ...settings,
              techniciansList: settings.techniciansList.filter(
                (tech) => tech._id !== selectedTechnician._id
              ),
            },
            {
              onSuccess: () => {
                toast.success("Deleted technician successfully");
                document.querySelector("#delete-tech-modal-closer").click();
                refetchSettings();
                setSelectedTechnician({});
              },
            }
          );
        }}
        isLoading={updatingSettings}
      />
    </DashboardLayout>
  );
}
