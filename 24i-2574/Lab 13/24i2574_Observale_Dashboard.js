const _1 = (md) => {
return (
md`# 24i-2574 Lab 13 Dashboard`
)
};

const _2 = async () => {
const {default: vegaEmbed} = await import("https://esm.sh/vega-embed").then((module) => {
  if (!("default" in module)) throw new SyntaxError(`export 'default' not found`);
  return module;
});

async function draw(spec) {
  const box = document.createElement("div");
  await vegaEmbed(box, spec);
  return box;
}
return {vegaEmbed,draw};
};

const _3 = async (FileAttachment) => {
const rawData = await FileAttachment("air_quality.csv").csv({typed: true});
return {rawData};
};

const _9 = (view,Inputs) => {
const selectedStation = view(Inputs.select(
  ["Industrial Zone", "City Center", "Green Park"],
  {label: "Select Station"}
));
return {selectedStation};
};

const _10 = (view,Inputs) => {
const alertLimit = view(Inputs.range([30, 150], {
  label: "Alert Limit (PM2.5)",
  step: 1,
  value: 75
}));
return {alertLimit};
};

const _7 = async (rawData,selectedStation,alertLimit,display,draw) => {
const stationValid = rawData.filter(
  d => d.station === selectedStation && d.pm25 != null && !Number.isNaN(d.pm25)
);

const daysAboveLimit = stationValid.filter(d => d.pm25 > alertLimit);

const stationMissing = rawData.filter(
  d => d.station === selectedStation && (d.pm25 == null || Number.isNaN(d.pm25))
);

const spec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v6.json",
  "width": 680,
  "height": 320,
  "title": {
    "text": `Daily PM2.5 Trend — ${selectedStation}`,
    "subtitle": `Alert Threshold: ${alertLimit} | Days above limit: ${daysAboveLimit.length}`,
    "anchor": "start"
  },
  "data": {"values": stationValid},
  "layer": [
    {
      "mark": {"type": "line", "point": true, "color": "#1f77b4"},
      "encoding": {
        "x": {"field": "date", "type": "temporal", "title": "Date"},
        "y": {"field": "pm25", "type": "quantitative", "title": "PM2.5 Level"},
        "tooltip": [
          {"field": "date", "type": "temporal", "title": "Date"},
          {"field": "station", "type": "nominal", "title": "Station"},
          {"field": "pm25", "type": "quantitative", "title": "PM2.5"},
          {"field": "temperature_c", "type": "quantitative", "title": "Temp (°C)"},
          {"field": "wind_speed_kmh", "type": "quantitative", "title": "Wind (km/h)"}
        ]
      }
    },
    {
      "mark": {
        "type": "rule",
        "color": "crimson",
        "strokeDash": [6, 4],
        "strokeWidth": 2
      },
      "encoding": {
        "y": {"datum": alertLimit}
      }
    }
  ]
};

display(await draw(spec));
return {stationValid,daysAboveLimit,stationMissing,spec};
};

const _11 = (display,md,alertLimit,selectedStation,daysAboveLimit,Inputs) => {
display(md`**Days above alert limit (${alertLimit}) for ${selectedStation}:** ${daysAboveLimit.length} days`);

display(Inputs.table(daysAboveLimit, {
  columns: ["date", "station", "pm25", "temperature_c", "wind_speed_kmh"],
  header: {
    date: "Date",
    station: "Station",
    pm25: "PM2.5",
    temperature_c: "Temp (°C)",
    wind_speed_kmh: "Wind (km/h)"
  }
}));
};

const _12 = (display,md,selectedStation,stationMissing,Inputs) => {
display(md`**Missing PM2.5 readings for ${selectedStation}:** ${stationMissing.length} rows`);

display(Inputs.table(stationMissing, {
  columns: ["date", "station", "pm25", "temperature_c", "wind_speed_kmh"],
  header: {
    date: "Date",
    station: "Station",
    pm25: "PM2.5",
    temperature_c: "Temp (°C)",
    wind_speed_kmh: "Wind (km/h)"
  }
}));
};

const _13 = (md) => {
return (
md`### Action Recommendation
The **Industrial Zone** requires immediate action first. Across the three-month monitoring window, it recorded the highest overall average PM2.5 (**95.28**) and worsened every single month—rising from **78.18** in August to **96.03** in September and **112.86** in October—breaching the 75 alert threshold on almost every day in the latter two months. One key limitation of this dataset is that it spans only three months from three single-point sensors with **12 missing readings** (half of which occurred in the Industrial Zone) and lacks direct emission-source logs to separate industrial output from seasonal weather changes.`
)
};

export default function define(runtime) {
  const main = runtime.module();
  main.builtin("display", (_) => _);
  main.builtin("view", (_) => _.value);
  const files = [
    {name: "air_quality.csv", href: "./air_quality.csv", mimeType: "text/csv", lastModified: 1795687874802, size: 10633}
  ];
  main.builtin("FileAttachment", runtime.fileAttachments(files));
  main.define("cell 1", ["md"], _1);
  main.define("cell 2", [], _2);
  main.define("vegaEmbed", ["cell 2"], (_) => _.vegaEmbed);
  main.define("draw", ["cell 2"], (_) => _.draw);
  main.define("cell 3", ["FileAttachment"], _3);
  main.define("rawData", ["cell 3"], (_) => _.rawData);
  main.define("cell 9", ["view","Inputs"], _9);
  main.define("selectedStation", ["cell 9"], (_) => _.selectedStation);
  main.define("cell 10", ["view","Inputs"], _10);
  main.define("alertLimit", ["cell 10"], (_) => _.alertLimit);
  main.define("cell 7", ["rawData","selectedStation","alertLimit","display","draw"], _7);
  main.define("stationValid", ["cell 7"], (_) => _.stationValid);
  main.define("daysAboveLimit", ["cell 7"], (_) => _.daysAboveLimit);
  main.define("stationMissing", ["cell 7"], (_) => _.stationMissing);
  main.define("spec", ["cell 7"], (_) => _.spec);
  main.define("cell 11", ["display","md","alertLimit","selectedStation","daysAboveLimit","Inputs"], _11);
  main.define("cell 12", ["display","md","selectedStation","stationMissing","Inputs"], _12);
  main.define("cell 13", ["md"], _13);
  return main;
}
