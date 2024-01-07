// {
//   "createdByUser":"650fbbff316d3f121fa5403a",
//   "actionType":"farm_created",
//   "actionDetails":"some logs...",
//   "actionDetailObject":{
//       "paymentMethod":{"card":true},
//       "intent":{"intent":"12345"},
//       "error":{"type":"general Error"},
//       "scheduleTestData":{"name":"Imran Khan"}
//   }

import { useMutation } from "react-query";

// }

export default function useLogActivity() {
  return useMutation(
    /**
     * @param {object} data
     * @param {string} data.createdByUser
     * @param {string} data.actionType
     * @param {string} data.actionDetails
     * @param {object} data.actionDetailObject
     * @param {object} data.actionDetailObject.paymentMethod
     * @param {object} data.actionDetailObject.intent
     * @param {object} data.actionDetailObject.error
     * @param {object} data.actionDetailObject.scheduleTestData
     */
    (data) =>
      axios.post(`${BACKEND_URL}/v1/activityLogs/createActivityLog`, data)
  );
}
