// Create a new component in your components folder (e.g., list-row.tsx)
import { LessonListItem } from "@/data/list-items";
import React, { memo } from "react";
import { View } from "react-native";
import { ListItem, ListItemPressMeasurement } from "./list-item";

type ListRowProps = {
  chunk: LessonListItem[]; // An array of up to 4 items
  riveFile?: any;
  onPressMeasure?: (measurement: ListItemPressMeasurement) => void;
};

// The height of 4 items stacked on top of each other
const ROW_HEIGHT = 78 * 4;

export const ListRow = memo(
  ({ chunk, riveFile, onPressMeasure }: ListRowProps) => {
    return (
      <View
        style={{
          height: ROW_HEIGHT,
          width: "100%",
        }}
        onLayout={(event) => {
          console.log("layout", event.nativeEvent.layout.height);
        }}
      >
        {chunk.map((item) => (
          <ListItem key={item.id} item={item} onPressMeasure={onPressMeasure} />
        ))}
      </View>
    );
  },
  (prevProps, nextProps) => {
    // Only re-render the row if any of its 4 items changed their status
    const prevStatuses = prevProps.chunk.map((c) => c.status).join(",");
    const nextStatuses = nextProps.chunk.map((c) => c.status).join(",");
    return (
      prevStatuses === nextStatuses && prevProps.riveFile === nextProps.riveFile
    );
  },
);
