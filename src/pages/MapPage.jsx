import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  GeoJSON,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix icon marker Leaflet untuk React/Vite
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function FitBounds({ geojson }) {
  const map = useMap();

  useEffect(() => {
    if (!geojson?.features?.length) return;

    const layer = L.geoJSON(geojson);
    const bounds = layer.getBounds();

    if (bounds.isValid()) {
      map.fitBounds(bounds, {
        padding: [40, 40],
      });
    }
  }, [geojson, map]);

  return null;
}

function safeJsonParse(value) {
  if (!value || typeof value !== "string") return value;

  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function getFirstArrayFromObject(obj) {
  if (!obj || typeof obj !== "object") return [];

  const candidates = [
    obj.data,
    obj.result,
    obj.results,
    obj.rows,
    obj.features,
    obj.features_data,
    obj.items,
    obj.geojson,
    obj.geojson?.features,
    obj.data?.features,
    obj.data?.rows,
    obj.data?.data,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) {
      return candidate;
    }
  }

  return [];
}

function findGeometry(item) {
  if (!item) return null;

  // Kalau item langsung geometry GeoJSON
  if (item.type && item.coordinates) {
    return item;
  }

  // Kalau item adalah Feature GeoJSON
  if (item.type === "Feature" && item.geometry) {
    return item.geometry;
  }

  // Kemungkinan umum dari API
  const geometryCandidates = [
    item.geometry,
    item.geom,
    item.geojson,
    item.geometry_geojson,
    item.geometryGeojson,
    item.the_geom,
    item.wkt,
    item.properties?.geometry,
    item.properties?.geojson,
  ];

  for (const candidate of geometryCandidates) {
    const parsed = safeJsonParse(candidate);

    if (parsed?.type === "Feature" && parsed.geometry) {
      return parsed.geometry;
    }

    if (parsed?.type && parsed.coordinates) {
      return parsed;
    }

    if (parsed?.geometry?.type && parsed.geometry?.coordinates) {
      return parsed.geometry;
    }
  }

  // Kalau data dari CSV punya latitude longitude
  const properties = item.properties || item.attributes || item;

  const lat =
    properties.latitude ||
    properties.lat ||
    properties._lat ||
    properties.y ||
    properties.Latitude ||
    properties.LATITUDE;

  const lng =
    properties.longitude ||
    properties.lng ||
    properties.lon ||
    properties.long ||
    properties._lng ||
    properties.x ||
    properties.Longitude ||
    properties.LONGITUDE;

  if (lat && lng) {
    return {
      type: "Point",
      coordinates: [Number(lng), Number(lat)],
    };
  }

  return null;
}

function findProperties(item) {
  if (!item) return {};

  const properties = {
    ...(item.properties || {}),
    ...(item.attributes || {}),
    ...(item.data || {}),
    ...item,
  };

  delete properties.geometry;
  delete properties.geom;
  delete properties.geojson;
  delete properties.geometry_geojson;
  delete properties.geometryGeojson;

  return properties;
}

function convertMapidResponseToGeoJson(rawData) {
  console.log("RAW RESPONSE MAPID:", rawData);

  // 1. Kalau response langsung FeatureCollection
  if (
    rawData?.type === "FeatureCollection" &&
    Array.isArray(rawData.features)
  ) {
    return rawData;
  }

  // 2. Kalau FeatureCollection dibungkus di data
  if (
    rawData?.data?.type === "FeatureCollection" &&
    Array.isArray(rawData.data.features)
  ) {
    return rawData.data;
  }

  // 3. Kalau FeatureCollection dibungkus di geojson
  if (
    rawData?.geojson?.type === "FeatureCollection" &&
    Array.isArray(rawData.geojson.features)
  ) {
    return rawData.geojson;
  }

  // 4. Kalau langsung array
  const arrayData = Array.isArray(rawData)
    ? rawData
    : getFirstArrayFromObject(rawData);

  if (!arrayData.length) {
    return null;
  }

  const features = arrayData
    .map((item, index) => {
      // Kalau sudah berbentuk Feature
      if (item?.type === "Feature" && item.geometry) {
        return item;
      }

      const parsedItem = safeJsonParse(item);

      if (parsedItem?.type === "Feature" && parsedItem.geometry) {
        return parsedItem;
      }

      const geometry = findGeometry(item);

      if (!geometry) {
        return null;
      }

      return {
        type: "Feature",
        id: item.id || item._id || item.key || index,
        geometry,
        properties: findProperties(item),
      };
    })
    .filter(Boolean);

  if (!features.length) {
    return null;
  }

  return {
    type: "FeatureCollection",
    features,
  };
}

function getFeatureLatLng(feature) {
  const geometry = feature?.geometry;

  if (!geometry) return null;

  if (geometry.type === "Point") {
    const [lng, lat] = geometry.coordinates;
    return [lat, lng];
  }

  try {
    const layer = L.geoJSON(feature);
    const center = layer.getBounds().getCenter();

    return [center.lat, center.lng];
  } catch {
    return null;
  }
}

function getRecommendation(score) {
  if (score >= 80) return "Sangat Layak";
  if (score >= 65) return "Layak";
  if (score >= 50) return "Cukup Layak";
  return "Perlu Kajian Lanjutan";
}

function getScoreColor(score) {
  if (score >= 80) return "#16a34a";
  if (score >= 65) return "#ca8a04";
  if (score >= 50) return "#f97316";
  return "#dc2626";
}

function normalizeKawasan(feature, index) {
  const p = feature.properties || {};
  const position = getFeatureLatLng(feature);

  return {
    id: p.id || p._id || feature.id || index,
    feature,
    position,

    nama:
      p.nama_kawasan ||
      p.nama_lokasi ||
      p.nama ||
      p.name ||
      p.title ||
      p.Nama_Kawasan ||
      `Kawasan Potensial ${index + 1}`,

    kecamatan:
      p.kecamatan ||
      p.nama_kecamatan ||
      p.district ||
      p.Kecamatan ||
      "-",

    kabupaten:
      p.kabupaten ||
      p.kota ||
      p.city ||
      p.Kabupaten ||
      "-",

    provinsi:
      p.provinsi ||
      p.province ||
      p.Provinsi ||
      "-",

    luasArea:
      p.luas_area ||
      p.luas ||
      p.area ||
      p.Luas_Area ||
      "-",

    zona:
      p.zona_tata_ruang ||
      p.zona ||
      p.landuse ||
      p.zoning ||
      p.Zona_Tata_Ruang ||
      "-",

    risikoBanjir:
      p.risiko_banjir ||
      p.banjir ||
      p.flood_risk ||
      p.Risiko_Banjir ||
      "Belum ada data",

    risikoLongsor:
      p.risiko_longsor ||
      p.longsor ||
      p.landslide_risk ||
      p.Risiko_Longsor ||
      "Belum ada data",

    aksesJalan:
      p.akses_jalan ||
      p.jarak_jalan ||
      p.road_access ||
      p.Akses_Jalan ||
      "-",

    fasilitasUmum:
      Number(
        p.fasilitas_umum ||
          p.jumlah_fasilitas ||
          p.public_facilities ||
          p.Fasilitas_Umum ||
          0
      ),

    kepadatanPenduduk:
      p.kepadatan_penduduk ||
      p.density ||
      p.Kepadatan_Penduduk ||
      "-",

    skor:
      Number(
        p.skor_kelayakan ||
          p.skor ||
          p.score ||
          p.landora_score ||
          p.Skor_Kelayakan ||
          0
      ),
  };
}

function MapPage() {
  const [geojson, setGeojson] = useState(null);
  const [kawasanList, setKawasanList] = useState([]);
  const [selectedKawasan, setSelectedKawasan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [filterRisiko, setFilterRisiko] = useState("Semua");
  const [filterZona, setFilterZona] = useState("Semua");

  const MAPID_FEATURES_URL = import.meta.env.VITE_MAPID_FEATURES_URL;

  useEffect(() => {
    async function fetchMapidFeatures() {
      try {
        setLoading(true);
        setErrorMessage("");

        if (!MAPID_FEATURES_URL) {
          throw new Error(
            "VITE_MAPID_FEATURES_URL belum diisi di file .env."
          );
        }

        const response = await fetch(MAPID_FEATURES_URL, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Gagal fetch API MapID. Status: ${response.status}`);
        }

        const rawData = await response.json();

        const featureCollection = convertMapidResponseToGeoJson(rawData);

        if (!featureCollection) {
          throw new Error(
            "API MapID berhasil dipanggil, tetapi geometry/koordinat belum ditemukan. Cek Console bagian RAW RESPONSE MAPID."
          );
        }

        if (!featureCollection.features.length) {
          throw new Error(
            "API MapID terbaca, tetapi features kosong. Pastikan layer MapID sudah berisi data lokasi."
          );
        }

        const normalizedData = featureCollection.features
          .map((feature, index) => normalizeKawasan(feature, index))
          .filter((item) => item.position);

        if (!normalizedData.length) {
          throw new Error(
            "Data API terbaca, tetapi tidak ada koordinat valid. Pastikan layer memiliki geometry Point/Polygon atau kolom latitude dan longitude."
          );
        }

        setGeojson(featureCollection);
        setKawasanList(normalizedData);
        setSelectedKawasan(normalizedData[0]);
      } catch (error) {
        console.error(error);
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMapidFeatures();
  }, [MAPID_FEATURES_URL]);

  const filteredKawasan = useMemo(() => {
    return kawasanList.filter((item) => {
      const matchRisiko =
        filterRisiko === "Semua" ||
        item.risikoBanjir === filterRisiko ||
        item.risikoLongsor === filterRisiko;

      const matchZona =
        filterZona === "Semua" || item.zona === filterZona;

      return matchRisiko && matchZona;
    });
  }, [kawasanList, filterRisiko, filterZona]);

  const summary = useMemo(() => {
    const total = filteredKawasan.length;

    const risikoTinggi = filteredKawasan.filter((item) => {
      return (
        ["Tinggi", "Sangat Tinggi"].includes(item.risikoBanjir) ||
        ["Tinggi", "Sangat Tinggi"].includes(item.risikoLongsor)
      );
    }).length;

    const lokasiPotensial = filteredKawasan.filter(
      (item) => item.skor >= 75
    ).length;

    const rataSkor =
      total > 0
        ? (
            filteredKawasan.reduce((sum, item) => sum + item.skor, 0) / total
          ).toFixed(1)
        : 0;

    return {
      total,
      risikoTinggi,
      lokasiPotensial,
      rataSkor,
    };
  }, [filteredKawasan]);

  const topKawasan = useMemo(() => {
    return [...filteredKawasan]
      .sort((a, b) => b.skor - a.skor)
      .slice(0, 5);
  }, [filteredKawasan]);

  const selected = selectedKawasan || filteredKawasan[0];

  return (
    <main className="map-page">
      <aside className="sidebar">
        <p className="eyebrow">LANDORA LAYERS</p>
        <h1>Analisis Perumahan</h1>

        <div className="layer-list">
          {[
            "Lokasi Potensial Perumahan",
            "Batas Administrasi",
            "Jaringan Jalan",
            "Fasilitas Umum",
            "Tata Ruang",
            "Risiko Banjir",
            "Risiko Longsor",
            "Kepadatan Penduduk",
          ].map((item, index) => (
            <label key={index} className="layer-item">
              <span>{item}</span>
              <input
                type="checkbox"
                defaultChecked={index === 0 || index < 6}
              />
            </label>
          ))}
        </div>

        <div className="filter-box">
          <label>Risiko Bencana</label>
          <select
            value={filterRisiko}
            onChange={(e) => setFilterRisiko(e.target.value)}
          >
            <option>Semua</option>
            <option>Rendah</option>
            <option>Sedang</option>
            <option>Tinggi</option>
            <option>Sangat Tinggi</option>
          </select>
        </div>

        <div className="filter-box">
          <label>Zona Tata Ruang</label>
          <select
            value={filterZona}
            onChange={(e) => setFilterZona(e.target.value)}
          >
            <option>Semua</option>
            <option>Permukiman</option>
            <option>Perdagangan</option>
            <option>Industri</option>
            <option>Konservasi</option>
          </select>
        </div>

        <button className="map-button">Terapkan Filter</button>

        <div className="apartment-list">
          <h3>Daftar Lokasi</h3>

          {filteredKawasan.length === 0 && (
            <p className="empty-text">
              Belum ada data lokasi yang sesuai filter.
            </p>
          )}

          {filteredKawasan.map((item) => (
            <button
              key={item.id}
              className={`apartment-card ${
                selected?.id === item.id ? "active" : ""
              }`}
              onClick={() => setSelectedKawasan(item)}
            >
              <strong>{item.nama}</strong>
              <span>
                {item.kecamatan}, {item.kabupaten}
              </span>
              <small>
                Skor Kelayakan: {item.skor || "-"} / 100
              </small>
            </button>
          ))}
        </div>
      </aside>

      <section className="map-main">
        {loading && (
          <div className="loading-box">
            Mengambil data live dari API MapID...
          </div>
        )}

        {errorMessage && (
          <div className="error-box">
            <strong>Terjadi kesalahan:</strong>
            <p>{errorMessage}</p>
          </div>
        )}

        <div className="map-wrapper">
          <MapContainer
            center={[-6.595, 106.816]}
            zoom={11}
            className="leaflet-map"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {geojson && <FitBounds geojson={geojson} />}

            {geojson && (
              <GeoJSON
                data={geojson}
                style={(feature) => {
                  const score = Number(
                    feature.properties?.skor_kelayakan ||
                      feature.properties?.skor ||
                      feature.properties?.score ||
                      feature.properties?.Skor_Kelayakan ||
                      0
                  );

                  return {
                    color: getScoreColor(score),
                    weight: 2,
                    fillOpacity: 0.2,
                  };
                }}
                onEachFeature={(feature, layer) => {
                  const kawasan = normalizeKawasan(feature, 0);

                  layer.bindPopup(`
                    <strong>${kawasan.nama}</strong><br/>
                    ${kawasan.kecamatan}, ${kawasan.kabupaten}<br/><br/>
                    Zona: ${kawasan.zona}<br/>
                    Risiko Banjir: ${kawasan.risikoBanjir}<br/>
                    Risiko Longsor: ${kawasan.risikoLongsor}<br/>
                    Skor Kelayakan: ${kawasan.skor || "-"} / 100<br/>
                    Rekomendasi: ${getRecommendation(kawasan.skor)}
                  `);

                  layer.on("click", () => {
                    setSelectedKawasan(kawasan);
                  });
                }}
              />
            )}

            {filteredKawasan.map((item) => (
              <Marker
                key={item.id}
                position={item.position}
                eventHandlers={{
                  click: () => setSelectedKawasan(item),
                }}
              >
                <Popup>
                  <strong>{item.nama}</strong>
                  <br />
                  {item.kecamatan}, {item.kabupaten}
                  <br />
                  <br />
                  Zona: {item.zona}
                  <br />
                  Risiko Banjir: {item.risikoBanjir}
                  <br />
                  Risiko Longsor: {item.risikoLongsor}
                  <br />
                  Skor Kelayakan: {item.skor || "-"} / 100
                  <br />
                  Rekomendasi: {getRecommendation(item.skor)}
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {selected && (
            <div className="map-floating-card">
              <h3>{selected.nama}</h3>
              <p>
                Luas Area <span>{selected.luasArea} Ha</span>
              </p>
              <p>
                Zona <span>{selected.zona}</span>
              </p>
              <p>
                Risiko Banjir <span>{selected.risikoBanjir}</span>
              </p>
              <p>
                Risiko Longsor <span>{selected.risikoLongsor}</span>
              </p>
              <p>
                Skor <strong>{selected.skor || "-"} / 100</strong>
              </p>
            </div>
          )}
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <p>Total Lokasi Dianalisis</p>
            <h2>{summary.total}</h2>
            <span>Data live dari API MapID</span>
          </div>

          <div className="summary-card">
            <p>Area Risiko Tinggi</p>
            <h2>{summary.risikoTinggi}</h2>
            <span className="danger">Perlu mitigasi</span>
          </div>

          <div className="summary-card">
            <p>Lokasi Potensial</p>
            <h2>{summary.lokasiPotensial}</h2>
            <span>Skor minimal 75</span>
          </div>

          <div className="summary-card">
            <p>Rata-rata Skor</p>
            <h2>{summary.rataSkor}</h2>
            <span>Hasil kalkulasi dinamis</span>
          </div>
        </div>

        <div className="analysis-grid">
          <div className="chart-card">
            <h3>Top 5 Lokasi Perumahan Terbaik</h3>
            <ol className="rank-list">
              {topKawasan.map((item) => (
                <li key={item.id}>
                  {item.nama} <span>{item.skor}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="chart-card">
            <h3>Parameter Analisis Landora</h3>
            <div className="risk-list">
              <p>
                <span></span> Zona tata ruang
              </p>
              <p>
                <span></span> Risiko banjir dan longsor
              </p>
              <p>
                <span></span> Akses jalan dan fasilitas umum
              </p>
              <p>
                <span></span> Kepadatan penduduk
              </p>
            </div>
          </div>

          <div className="chart-card">
            <h3>Kesimpulan Sementara</h3>
            <p>
              Lokasi dengan skor tinggi dapat diprioritaskan sebagai kawasan
              pengembangan perumahan. Lokasi dengan risiko bencana tinggi perlu
              dianalisis lebih lanjut sebelum direkomendasikan.
            </p>
          </div>
        </div>
      </section>

      <aside className="info-panel">
        <p className="eyebrow">INFORMASI LOKASI</p>

        {selected ? (
          <>
            <h2>{selected.nama}</h2>
            <p>
              {selected.kecamatan}, {selected.kabupaten}, {selected.provinsi}
            </p>

            <div className="score-circle">
              <h3>{selected.skor || "-"}</h3>
              <span>/100</span>
            </div>

            <div className="info-box">
              <h3>Ringkasan Analisis</h3>
              <p>
                Luas Area <span>{selected.luasArea} Ha</span>
              </p>
              <p>
                Zona <span>{selected.zona}</span>
              </p>
              <p>
                Akses Jalan <span>{selected.aksesJalan}</span>
              </p>
              <p>
                Risiko Banjir <span>{selected.risikoBanjir}</span>
              </p>
              <p>
                Risiko Longsor <span>{selected.risikoLongsor}</span>
              </p>
              <p>
                Fasilitas Umum <span>{selected.fasilitasUmum}</span>
              </p>
              <p>
                Kepadatan <span>{selected.kepadatanPenduduk}</span>
              </p>
            </div>

            <div className="info-box">
              <h3>Rekomendasi</h3>
              <p>
                Status <span>{getRecommendation(selected.skor)}</span>
              </p>
            </div>

            <button className="map-button">Analisis Lokasi Ini</button>

            <div className="panel-buttons">
              <button>Bandingkan</button>
              <button>Export</button>
            </div>
          </>
        ) : (
          <p>Pilih salah satu lokasi pada peta.</p>
        )}
      </aside>
    </main>
  );
}

export default MapPage;