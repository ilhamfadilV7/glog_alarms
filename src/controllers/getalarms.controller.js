// src/controllers/alarms.controller.js
const { ApiResponse } = require("../utils/ApiResponse");
const { queryDb } = require("../db/multi");
const { toJakartaYYYYMMDDHHMMSS } = require("../utils/time");

const ALLOWED_CODES = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);

function makeAlarmsHandler(dbKey) {
  return async (req, res, next) => {
    try {
      const { device_id, device_name } = req.body || {};
      if (
        (!device_id || device_id === "") &&
        (!device_name || device_name === "")
      ) {
        return res
          .status(400)
          .json(
            ApiResponse.fail(
              "device_id atau device_name wajib di-body JSON",
              400
            )
          );
      }

      let where, params;
      if (device_id && device_id !== "") {
        where = "device_id = :device_id";
        params = { device_id };
      } else {
        where = "name = :device_name";
        params = { device_name };
      }

      const sql = `
        SELECT id, sid, name, code, descr, gdt, sdt
        FROM alarms
        WHERE ${where}
        ORDER BY id DESC
        LIMIT 10
      `;
      const rows = await queryDb(dbKey, sql, params);

      if (!rows.length) {
        return res
          .status(404)
          .json(
            ApiResponse.fail("Device tidak terdaftar / data tidak ada", 404)
          );
      }

      const filtered = rows.filter((r) => {
        const num = Number(r.code);
        return Number.isFinite(num) && ALLOWED_CODES.has(num);
      });

      console.log(filtered);

      const alarms = filtered.map((r) => ({
        name: r.name,
        deskripsi: r.descr,
        date: r.gdt,
      }));

      if (!alarms.length) {
        // device ada, tapi semua code di luar whitelist
        return res
          .status(404)
          .json(
            ApiResponse.fail("Data tidak ada (code di luar whitelist)", 404)
          );
      }

      // const alarms = rows.map((r) => ({
      //   name: r.name,
      //   descr: r.descr,
      //   sdt: r.sdt,
      //   // date: toJakartaYYYYMMDDHHMMSS(r.gdt), // contoh: hanya tampilkan field yang dibutuhkan
      // }));

      return res.json(ApiResponse.success({ db: dbKey, alarms }, "OK"));
    } catch (err) {
      return next(err);
    }
  };
}

const getMedanAlarms = makeAlarmsHandler("medan");
const getAsahanAlarms = makeAlarmsHandler("asahan");
const getPematangAlarms = makeAlarmsHandler("pematang");

module.exports = { getMedanAlarms, getAsahanAlarms, getPematangAlarms };
