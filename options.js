let token = "Bua5e2P6OW3SZiUvxjQDPkbfpRtZHPAuCbkRbVJD1zcAJcw6nFT4ptv9lheRwAkl";
let sessionid = "6sv5f9ptwfw41ql92rxiiim4ew895a3e";

module.exports = {
  headers: {
    accept: "*/*",
    "accept-language": "ru,en;q=0.9,en-GB;q=0.8,en-US;q=0.7",
    "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
    "sec-ch-ua":
      '"Not)A;Brand";v="8", "Chromium";v="138", "Microsoft Edge";v="138"',
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": '"Windows"',
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin",
    "x-requested-with": "XMLHttpRequest",
    "x-xsrftoken": token,
    cookie: `csrf_token_header_name=X-XSRFTOKEN; ssuz_sessionid=${sessionid}; csrftoken=${token}`,
    Referer: "https://college.07.edu.o7.com/desk/",
  },
  body: "start=0&limit=50&group_id=2583",
  method: "POST",
};

