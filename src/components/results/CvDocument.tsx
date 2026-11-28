import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { SECTION_TITLES, SectionKey, certificationLine, contactItems, orderedSections } from "../../lib/cvLayout";
import { GeneratedCv } from "../../types/result";

// Plain single-column layout with standard fonts, which applicant tracking systems read reliably.
const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 44,
    paddingHorizontal: 46,
    fontFamily: "Times-Roman",
    fontSize: 10.5,
    lineHeight: 1.4,
    color: "#16213E",
  },
  name: { fontFamily: "Helvetica-Bold", fontSize: 22, lineHeight: 1.2, marginBottom: 4 },
  headline: { fontFamily: "Helvetica", fontSize: 11.5, lineHeight: 1.3, color: "#3B4766" },
  contact: { flexDirection: "row", flexWrap: "wrap", marginTop: 6, fontSize: 9.5 },
  contactItem: { marginRight: 14 },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10.5,
    marginTop: 14,
    marginBottom: 6,
    paddingBottom: 2,
    borderBottomWidth: 1,
    borderBottomColor: "#16213E",
  },
  entry: { marginBottom: 7 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  strong: { fontFamily: "Times-Bold" },
  muted: { color: "#3B4766" },
  bullet: { flexDirection: "row", marginTop: 1.5 },
  bulletMark: { width: 10 },
  bulletText: { flex: 1 },
});

function Bullets({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item, i) => (
        <View key={i} style={styles.bullet} wrap={false}>
          <Text style={styles.bulletMark}>•</Text>
          <Text style={styles.bulletText}>{item}</Text>
        </View>
      ))}
    </>
  );
}

function Section({ name, cv }: { name: SectionKey; cv: GeneratedCv }) {
  switch (name) {
    case "summary":
      return <Text>{cv.summary}</Text>;

    case "experience":
      return (
        <>
          {cv.experience.map((x, i) => (
            <View key={i} style={styles.entry}>
              <View style={styles.row}>
                <Text style={styles.strong}>{x.role}</Text>
                <Text style={styles.muted}>{x.dates}</Text>
              </View>
              <Text style={styles.muted}>{[x.company, x.location].filter(Boolean).join(", ")}</Text>
              <Bullets items={x.bullets} />
            </View>
          ))}
        </>
      );

    case "education":
      return (
        <>
          {cv.education.map((e, i) => (
            <View key={i} style={styles.entry} wrap={false}>
              <View style={styles.row}>
                <Text style={styles.strong}>{e.qualification || e.institution}</Text>
                <Text style={styles.muted}>{e.dates}</Text>
              </View>
              {e.qualification && e.institution ? <Text style={styles.muted}>{e.institution}</Text> : null}
              <Bullets items={e.details} />
            </View>
          ))}
        </>
      );

    case "projects":
      return (
        <>
          {cv.projects.map((p, i) => (
            <View key={i} style={styles.entry} wrap={false}>
              <View style={styles.row}>
                <Text style={styles.strong}>{p.name}</Text>
                <Text style={styles.muted}>{p.link}</Text>
              </View>
              {p.description ? <Text>{p.description}</Text> : null}
            </View>
          ))}
        </>
      );

    case "skills":
      return <Text>{cv.skills.join(", ")}</Text>;

    case "certifications":
      return <Bullets items={cv.certifications.map(certificationLine)} />;

    case "achievements":
      return <Bullets items={cv.achievements} />;
  }
}

export default function CvDocument({ cv }: { cv: GeneratedCv }) {
  return (
    <Document title={`${cv.fullName} CV`} author={cv.fullName}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{cv.fullName}</Text>
        {cv.headline ? <Text style={styles.headline}>{cv.headline}</Text> : null}
        <View style={styles.contact}>
          {contactItems(cv).map((item) => (
            <Text key={item} style={styles.contactItem}>
              {item}
            </Text>
          ))}
        </View>

        {orderedSections(cv).map((name) => (
          <View key={name}>
            <Text style={styles.sectionTitle} minPresenceAhead={40}>
              {SECTION_TITLES[name]}
            </Text>
            <Section name={name} cv={cv} />
          </View>
        ))}
      </Page>
    </Document>
  );
}