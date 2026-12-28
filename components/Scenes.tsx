import s from "./scenes.module.css";

// Drawn screens for projects that have no screenshots yet. Replace each with real ones when available.

const rooms = [
  ["08:00", "Strength room", "80%", "8 of 10", "2 waiting"],
  ["09:00", "Treadmills", "50%", "6 of 12", "Open"],
  ["10:00", "Spinning class", "100%", "20 of 20", "5 waiting"],
  ["11:00", "Yoga studio", "40%", "6 of 15", "Open"],
  ["12:00", "Strength room", "70%", "7 of 10", "Open"],
  ["13:00", "Boxing", "100%", "8 of 8", "1 waiting"],
  ["14:00", "Pilates", "60%", "9 of 15", "Open"],
];

export function GymScene() {
  return (
    <div className={s.fill} style={{ background: "linear-gradient(135deg,#d3d4dd,#f1f1f4)" }}>
      <div className={s.window} style={{ left: "9%", top: "13%", width: "52em", height: "40em" }}>
        <div className={s.side}>
          <b>Gym</b>
          <span data-on="">Schedule</span>
          <span>Queue</span>
          <span>Members</span>
          <span>Roles</span>
        </div>
        <div className={s.main}>
          <div className={s.head}>
            Today <i>Book a place</i>
          </div>
          {rooms.map(([time, name, value, count, state]) => (
            <div key={time} className={s.row} style={{ gridTemplateColumns: "3.5em 9em 8em 5em 6em" }}>
              <small>{time}</small>
              <span>{name}</span>
              <span className={s.bar} style={{ "--v": value } as React.CSSProperties} />
              <small>{count}</small>
              <span className={s.tag} data-dark={state === "Open" ? undefined : ""}>{state}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const courses = [
  ["Introduction to C#", "24 students", "Active"],
  ["Databases with SQL", "18 students", "Active"],
  ["Web development", "31 students", "Active"],
  ["Data structures", "12 students", "Draft"],
  ["Algorithms", "22 students", "Active"],
  ["Operating systems", "15 students", "Draft"],
  ["Networks", "19 students", "Active"],
];

export function CoursesScene() {
  return (
    <div className={s.fill} style={{ background: "linear-gradient(135deg,#1b1748,#3a3668)" }}>
      <div className={s.window} style={{ right: "9%", top: "13%", width: "52em", height: "40em" }}>
        <div className={s.side}>
          <b>Courses</b>
          <span>Overview</span>
          <span data-on="">Courses</span>
          <span>Students</span>
          <span>Reports</span>
        </div>
        <div className={s.main}>
          <div className={s.head}>
            All courses <i>New course</i>
          </div>
          {courses.map(([name, count, state]) => (
            <div key={name} className={s.row} style={{ gridTemplateColumns: "16em 9em 6em" }}>
              <span>{name}</span>
              <small>{count}</small>
              <span className={s.tag} data-dark={state === "Active" ? "" : undefined}>{state}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChatScene() {
  return (
    <div className={s.fill} style={{ background: "radial-gradient(circle at 60% 30%,#3a3668,#131038 70%)" }}>
      <div className={s.phone} style={{ left: "17%", top: "34%", rotate: "-9deg" }}>
        <div className={s.dots}>••••</div>
        <div className={s.keys}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n}>{n}</span>)}
        </div>
      </div>
      <div className={s.phone} style={{ left: "47%", top: "11%", rotate: "7deg" }}>
        <h4>
          Chat <small>On this device, no network</small>
        </h4>
        <p className={s.me}>Does this work without internet?</p>
        <p className={s.bot}>Yes. The model runs on your phone, so nothing you write is sent anywhere.</p>
        <p className={s.me}>And my history?</p>
        <p className={s.bot}>It is encrypted, and opens only with your PIN.</p>
        <p className={s.input}>Write a message</p>
      </div>
    </div>
  );
}
