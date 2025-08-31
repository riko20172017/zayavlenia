const fs = require("fs");
const options = require("./options.js");
const ExcelJS = require('exceljs');

const groups = [
  "ИП-1",
  "ИП-2",
  "ИПД-3",
  "ИПД-5",
  "ОБД-1",
  "ССАД-6",
  "ССАД-7",
  "ССАД-9",
];

// async function getGroupsId() {
//   fetch("https://college.07.edu.o7.com/actions/group/objectrowsaction", {
//     ...options,
//     body: "period_id=21&limit=75",
//   })
//     .then((res) => res.json())
//     .then((data) => {
//       let { rows } = data;
//       const groupsInfo = rows
//         .filter((row) =>
//           groups.includes(row.group_actual_name.split(" ").shift())
//         )
//         .map((row) => ({
//           name: row.group_actual_name.split(" ").shift(),
//           id: row.id,
//         }));
//       console.log(groupsInfo);
//       getStudents(groupsInfo);
//     })
//     .catch((err) => console.error(err));
// }

async function getStudents() {
  const url = "https://college.07.edu.o7.com/actions/student/studentrowsaction";
  for (const groupName of groups) {
    try {
      const response = await fetch(url, {
        ...options,
        body: `start=0&limit=100&group_filter=${groupName}`,
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      const { rows } = result;

      for (const row of rows) {
        try {
          const res = await fetch(
            "https://college.07.edu.o7.com/actions/student/cerificate_save",
            {
              ...options,
              body: `student_id=${row.id}&period_id=21&space_requirements=Госуслуги`,
            }
          );

          if (!res.ok) {
            console.error(`Ошибка при запросе: статус ${res.status}`);
            continue; // Переходим к следующему, даже если неудача (или можно `break`, если нужно остановить)
          }

          const text = await res.text();
          const match = text.match(/location\.href='([^']+)'/);
          if (match) {
            const fileUrl = `https://college.07.edu.o7.com${match[1]}`;

            // Скачиваем файл через встроенный fetch
            const fileRes = await fetch(fileUrl, {
              headers: { cookie: options.headers.cookie },
            });
            if (!fileRes.ok) {
              console.error(
                `Ошибка скачивания файла: статус ${fileRes.status}`
              );
              continue;
            }
            const arrayBuffer = await fileRes.arrayBuffer();
            fs.writeFileSync(
              `./files/${row.actual_group_name}_${row.fullname}.xls`,
              Buffer.from(arrayBuffer)
            );
            console.log(`✅: ${row.actual_group_name}_${row.fullname}`);
          } else {
            console.error(`🚫: ${row.actual_group_name}_${row.fullname}`);
          }
        } catch (error) {
          console.error(`Ошибка при запросе:`, error);
        }
      }

      console.log("Все запросы обработаны.");
    } catch (error) {
      console.error(error.message);
    }
  }
}

getStudents();
