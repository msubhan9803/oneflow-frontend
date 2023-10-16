import { ROUTES } from "@/lib/constants";
import useNotifications from "@/lib/notifications/useNotifications";
import { formatDateToMMDDYYYY } from "@/lib/utils";

export default function Notifications() {
  const { data: notifications } = useNotifications();

  return (
    <div
      className="offcanvas offcanvas-end overflow-auto"
      datas-bs-backdrop="false"
      tabIndex={-1}
      id="notificationsDrawer"
      aria-labelledby="offcanvasRightLabel"
    >
      <div className="offcanvas-header">
        <h1 id="offcanvasRightLabel" className="fw-normal">
          Notifications
        </h1>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>
      <div className="offcanvas-bodys">
        <div>
          {/* Tab Content */}
          <ul className="list-group list-group-flush navbar-card-list-group">
            {notifications?.map((notification) => (
              <li className="list-group-item" key={notification._id}>
                <div href="#">
                  <div className="row">
                    <div className="col">
                      <h6 className="mb-1 fw-normal text-into text-uppercase">
                        {notification.title}
                      </h6>
                      <p
                        className="text-body fw-light mb-0"
                        dangerouslySetInnerHTML={{
                          __html: notification.bodyText?.replace(
                            /\(?#([0-9a-zA-Z]+)\)?/,
                            `<a href="${ROUTES.request}/$1">#$1</a>`
                          ),
                        }}
                      >
                        {/* {notification.bodyText} */}
                      </p>
                      <small className="col-auto text-muted fw-light">
                        {formatDateToMMDDYYYY(notification.updatedAt, {
                          delimiter: "/",
                        })}
                      </small>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
