"use client";
import { useMemo, useState } from "react";

type Game = {date:string;away:string;home:string;time:string;tv:string};
export const games: Game[] = [
  {
    "date": "2026-12-30",
    "away": "Oregon",
    "home": "Ohio State",
    "tv": "BTN",
    "time": "4:00 PM"
  },
  {
    "date": "2026-12-30",
    "away": "USC",
    "home": "Purdue",
    "tv": "BTN",
    "time": "6:00 PM"
  },
  {
    "date": "2027-01-02",
    "away": "Rutgers",
    "home": "Purdue",
    "tv": "BTN",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-02",
    "away": "Ohio State",
    "home": "Iowa",
    "tv": "Peacock",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-02",
    "away": "USC",
    "home": "Indiana",
    "tv": "Peacock",
    "time": "2:00 PM"
  },
  {
    "date": "2027-01-02",
    "away": "Washington",
    "home": "Michigan",
    "tv": "FOX",
    "time": "2:00 PM"
  },
  {
    "date": "2027-01-02",
    "away": "Oregon",
    "home": "Penn State",
    "tv": "BTN",
    "time": "2:00 PM"
  },
  {
    "date": "2027-01-02",
    "away": "Michigan State",
    "home": "Nebraska",
    "tv": "CBS",
    "time": "3:45 PM"
  },
  {
    "date": "2027-01-02",
    "away": "UCLA",
    "home": "Maryland",
    "tv": "FS1",
    "time": "6:00 PM"
  },
  {
    "date": "2027-01-02",
    "away": "Illinois",
    "home": "Wisconsin",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-01-03",
    "away": "Minnesota",
    "home": "Northwestern",
    "tv": "BTN",
    "time": "7:30 PM"
  },
  {
    "date": "2027-01-05",
    "away": "UCLA",
    "home": "Rutgers",
    "tv": "BTN",
    "time": "6:00 PM"
  },
  {
    "date": "2027-01-05",
    "away": "Washington",
    "home": "Michigan State",
    "tv": "FS1",
    "time": "6:30 PM"
  },
  {
    "date": "2027-01-05",
    "away": "Michigan",
    "home": "Nebraska",
    "tv": "Peacock",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-05",
    "away": "USC",
    "home": "Maryland",
    "tv": "BTN",
    "time": "8:00 PM"
  },
  {
    "date": "2027-01-05",
    "away": "Purdue",
    "home": "Illinois",
    "tv": "Peacock",
    "time": "9:00 PM"
  },
  {
    "date": "2027-01-06",
    "away": "Northwestern",
    "home": "Ohio State",
    "tv": "BTN",
    "time": "6:30 PM"
  },
  {
    "date": "2027-01-06",
    "away": "Penn State",
    "home": "Minnesota",
    "tv": "BTN",
    "time": "8:30 PM"
  },
  {
    "date": "2027-01-06",
    "away": "Wisconsin",
    "home": "Iowa",
    "tv": "FS1",
    "time": "8:30 PM"
  },
  {
    "date": "2027-01-06",
    "away": "Indiana",
    "home": "Oregon",
    "tv": "BTN",
    "time": "10:30 PM"
  },
  {
    "date": "2027-01-08",
    "away": "USC",
    "home": "Rutgers",
    "tv": "FS1",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-08",
    "away": "Purdue",
    "home": "Michigan",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-01-09",
    "away": "Minnesota",
    "home": "Wisconsin",
    "tv": "BTN",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-09",
    "away": "Indiana",
    "home": "Washington",
    "tv": "Peacock",
    "time": "3:00 PM"
  },
  {
    "date": "2027-01-09",
    "away": "Ohio State",
    "home": "Illinois",
    "tv": "CBS",
    "time": "4:00 PM"
  },
  {
    "date": "2027-01-09",
    "away": "Maryland",
    "home": "Iowa",
    "tv": "FS1",
    "time": "6:00 PM"
  },
  {
    "date": "2027-01-09",
    "away": "Michigan State",
    "home": "UCLA",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-01-10",
    "away": "Northwestern",
    "home": "Penn State",
    "tv": "BTN",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-10",
    "away": "Nebraska",
    "home": "Oregon",
    "tv": "BTN",
    "time": "6:30 PM"
  },
  {
    "date": "2027-01-12",
    "away": "Maryland",
    "home": "Indiana",
    "tv": "FS1",
    "time": "6:00 PM"
  },
  {
    "date": "2027-01-12",
    "away": "Minnesota",
    "home": "Michigan",
    "tv": "BTN",
    "time": "6:30 PM"
  },
  {
    "date": "2027-01-12",
    "away": "Ohio State",
    "home": "Purdue",
    "tv": "Peacock",
    "time": "8:00 PM"
  },
  {
    "date": "2027-01-12",
    "away": "Iowa",
    "home": "Rutgers",
    "tv": "BTN",
    "time": "8:30 PM"
  },
  {
    "date": "2027-01-12",
    "away": "Michigan State",
    "home": "USC",
    "tv": "Peacock",
    "time": "10:00 PM"
  },
  {
    "date": "2027-01-13",
    "away": "Penn State",
    "home": "Wisconsin",
    "tv": "BTN",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-13",
    "away": "Illinois",
    "home": "Northwestern",
    "tv": "BTN",
    "time": "9:00 PM"
  },
  {
    "date": "2027-01-13",
    "away": "Nebraska",
    "home": "Washington",
    "tv": "BTN",
    "time": "11:00 PM"
  },
  {
    "date": "2027-01-16",
    "away": "Michigan",
    "home": "Indiana",
    "tv": "CBS",
    "time": "1:00 PM"
  },
  {
    "date": "2027-01-16",
    "away": "Rutgers",
    "home": "Northwestern",
    "tv": "BTN",
    "time": "1:00 PM"
  },
  {
    "date": "2027-01-16",
    "away": "Illinois",
    "home": "Maryland",
    "tv": "Peacock",
    "time": "2:00 PM"
  },
  {
    "date": "2027-01-16",
    "away": "Washington",
    "home": "UCLA",
    "tv": "BTN",
    "time": "3:00 PM"
  },
  {
    "date": "2027-01-16",
    "away": "Oregon",
    "home": "Michigan State",
    "tv": "FS1",
    "time": "4:00 PM"
  },
  {
    "date": "2027-01-16",
    "away": "Wisconsin",
    "home": "USC",
    "tv": "FS1",
    "time": "6:00 PM"
  },
  {
    "date": "2027-01-16",
    "away": "Iowa",
    "home": "Nebraska",
    "tv": "FS1/FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-01-17",
    "away": "Penn State",
    "home": "Ohio State",
    "tv": "BTN",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-17",
    "away": "Purdue",
    "home": "Minnesota",
    "tv": "BTN",
    "time": "2:00 PM"
  },
  {
    "date": "2027-01-19",
    "away": "Rutgers",
    "home": "Maryland",
    "tv": "BTN",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-19",
    "away": "Oregon",
    "home": "Michigan",
    "tv": "Peacock",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-19",
    "away": "Nebraska",
    "home": "Illinois",
    "tv": "Peacock",
    "time": "9:00 PM"
  },
  {
    "date": "2027-01-19",
    "away": "Wisconsin",
    "home": "UCLA",
    "tv": "FS1",
    "time": "10:30 PM"
  },
  {
    "date": "2027-01-20",
    "away": "Purdue",
    "home": "Penn State",
    "tv": "BTN",
    "time": "6:30 PM"
  },
  {
    "date": "2027-01-20",
    "away": "Indiana",
    "home": "Minnesota",
    "tv": "BTN",
    "time": "8:30 PM"
  },
  {
    "date": "2027-01-20",
    "away": "Northwestern",
    "home": "Washington",
    "tv": "BTN",
    "time": "10:30 PM"
  },
  {
    "date": "2027-01-22",
    "away": "UCLA",
    "home": "Nebraska",
    "tv": "FS1",
    "time": "9:00 PM"
  },
  {
    "date": "2027-01-23",
    "away": "Minnesota",
    "home": "Rutgers",
    "tv": "BTN",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-23",
    "away": "Maryland",
    "home": "Purdue",
    "tv": "FS1",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-23",
    "away": "Michigan State",
    "home": "Ohio State",
    "tv": "CBS",
    "time": "1:00 PM"
  },
  {
    "date": "2027-01-23",
    "away": "Washington",
    "home": "Wisconsin",
    "tv": "BTN",
    "time": "2:00 PM"
  },
  {
    "date": "2027-01-23",
    "away": "Michigan",
    "home": "USC",
    "tv": "NBC",
    "time": "3:00 PM"
  },
  {
    "date": "2027-01-23",
    "away": "Penn State",
    "home": "Iowa",
    "tv": "BTN",
    "time": "4:00 PM"
  },
  {
    "date": "2027-01-23",
    "away": "Northwestern",
    "home": "Oregon",
    "tv": "Peacock",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-24",
    "away": "Illinois",
    "home": "Indiana",
    "tv": "CBS",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-26",
    "away": "Iowa",
    "home": "Ohio State",
    "tv": "FS1",
    "time": "6:00 PM"
  },
  {
    "date": "2027-01-26",
    "away": "Nebraska",
    "home": "Purdue",
    "tv": "Peacock",
    "time": "6:00 PM"
  },
  {
    "date": "2027-01-26",
    "away": "Wisconsin",
    "home": "Maryland",
    "tv": "Peacock",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-26",
    "away": "Penn State",
    "home": "Michigan State",
    "tv": "BTN",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-26",
    "away": "Washington",
    "home": "Minnesota",
    "tv": "BTN",
    "time": "9:00 PM"
  },
  {
    "date": "2027-01-26",
    "away": "Michigan",
    "home": "UCLA",
    "tv": "Peacock",
    "time": "10:00 PM"
  },
  {
    "date": "2027-01-27",
    "away": "Indiana",
    "home": "Northwestern",
    "tv": "BTN",
    "time": "7:00 PM"
  },
  {
    "date": "2027-01-27",
    "away": "USC",
    "home": "Illinois",
    "tv": "BTN",
    "time": "9:00 PM"
  },
  {
    "date": "2027-01-27",
    "away": "Rutgers",
    "home": "Oregon",
    "tv": "BTN",
    "time": "11:00 PM"
  },
  {
    "date": "2027-01-30",
    "away": "Maryland",
    "home": "Penn State",
    "tv": "BTN",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-30",
    "away": "UCLA",
    "home": "Indiana",
    "tv": "CBS",
    "time": "12:00 PM"
  },
  {
    "date": "2027-01-30",
    "away": "USC",
    "home": "Northwestern",
    "tv": "BTN",
    "time": "2:00 PM"
  },
  {
    "date": "2027-01-30",
    "away": "Ohio State",
    "home": "Michigan",
    "tv": "FOX",
    "time": "3/8:00 PM"
  },
  {
    "date": "2027-01-30",
    "away": "Purdue",
    "home": "Michigan State",
    "tv": "FOX",
    "time": "3/8:00 PM"
  },
  {
    "date": "2027-01-30",
    "away": "Rutgers",
    "home": "Washington",
    "tv": "BTN",
    "time": "4:00 PM"
  },
  {
    "date": "2027-01-30",
    "away": "Nebraska",
    "home": "Iowa",
    "tv": "Peacock",
    "time": "5:00 PM"
  },
  {
    "date": "2027-01-31",
    "away": "Wisconsin",
    "home": "Minnesota",
    "tv": "FS1",
    "time": "1:00 PM"
  },
  {
    "date": "2027-02-02",
    "away": "Indiana",
    "home": "Penn State",
    "tv": "FS1",
    "time": "6:00 PM"
  },
  {
    "date": "2027-02-02",
    "away": "Maryland",
    "home": "Michigan State",
    "tv": "Peacock",
    "time": "7:00 PM"
  },
  {
    "date": "2027-02-02",
    "away": "UCLA",
    "home": "Illinois",
    "tv": "Peacock",
    "time": "9:00 PM"
  },
  {
    "date": "2027-02-03",
    "away": "Purdue",
    "home": "Rutgers",
    "tv": "BTN",
    "time": "6:30 PM"
  },
  {
    "date": "2027-02-03",
    "away": "Oregon",
    "home": "Wisconsin",
    "tv": "BTN",
    "time": "8:30 PM"
  },
  {
    "date": "2027-02-03",
    "away": "Iowa",
    "home": "USC",
    "tv": "BTN",
    "time": "10:30 PM"
  },
  {
    "date": "2027-02-05",
    "away": "Michigan State",
    "home": "Illinois",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-02-06",
    "away": "Ohio State",
    "home": "Penn State",
    "tv": "BTN",
    "time": "12:00 PM"
  },
  {
    "date": "2027-02-06",
    "away": "Northwestern",
    "home": "Purdue",
    "tv": "FS1",
    "time": "12:00 PM"
  },
  {
    "date": "2027-02-06",
    "away": "Minnesota",
    "home": "USC",
    "tv": "FS1",
    "time": "4:00 PM"
  },
  {
    "date": "2027-02-06",
    "away": "Indiana",
    "home": "Nebraska",
    "tv": "FOX",
    "time": "2:30/6/8 PM"
  },
  {
    "date": "2027-02-06",
    "away": "Michigan",
    "home": "Wisconsin",
    "tv": "FOX",
    "time": "2:30/6/8 PM"
  },
  {
    "date": "2027-02-06",
    "away": "Iowa",
    "home": "UCLA",
    "tv": "FOX",
    "time": "6/8 PM"
  },
  {
    "date": "2027-02-07",
    "away": "Washington",
    "home": "Oregon",
    "tv": "FS1",
    "time": "4:30 PM"
  },
  {
    "date": "2027-02-09",
    "away": "Nebraska",
    "home": "Maryland",
    "tv": "FS1",
    "time": "6:30 PM"
  },
  {
    "date": "2027-02-09",
    "away": "Illinois",
    "home": "Michigan",
    "tv": "Peacock",
    "time": "7:00 PM"
  },
  {
    "date": "2027-02-09",
    "away": "Northwestern",
    "home": "Indiana",
    "tv": "BTN",
    "time": "7:30 PM"
  },
  {
    "date": "2027-02-09",
    "away": "Wisconsin",
    "home": "Ohio State",
    "tv": "FS1",
    "time": "8:30 PM"
  },
  {
    "date": "2027-02-09",
    "away": "Minnesota",
    "home": "UCLA",
    "tv": "Peacock",
    "time": "10:00 PM"
  },
  {
    "date": "2027-02-10",
    "away": "Rutgers",
    "home": "Michigan State",
    "tv": "BTN",
    "time": "6:30 PM"
  },
  {
    "date": "2027-02-10",
    "away": "Oregon",
    "home": "Iowa",
    "tv": "BTN",
    "time": "8:30 PM"
  },
  {
    "date": "2027-02-10",
    "away": "USC",
    "home": "Washington",
    "tv": "BTN",
    "time": "10:30 PM"
  },
  {
    "date": "2027-02-12",
    "away": "Illinois",
    "home": "Purdue",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-02-12",
    "away": "Penn State",
    "home": "Nebraska",
    "tv": "FS1",
    "time": "9:30 PM"
  },
  {
    "date": "2027-02-13",
    "away": "Wisconsin",
    "home": "Rutgers",
    "tv": "BTN",
    "time": "12:00 PM"
  },
  {
    "date": "2027-02-13",
    "away": "Indiana",
    "home": "Maryland",
    "tv": "FOX",
    "time": "12:00 PM"
  },
  {
    "date": "2027-02-13",
    "away": "Michigan State",
    "home": "Michigan",
    "tv": "CBS",
    "time": "1:00 PM"
  },
  {
    "date": "2027-02-13",
    "away": "Oregon",
    "home": "Minnesota",
    "tv": "BTN",
    "time": "2:00 PM"
  },
  {
    "date": "2027-02-13",
    "away": "Iowa",
    "home": "Northwestern",
    "tv": "FS1",
    "time": "2:00 PM"
  },
  {
    "date": "2027-02-13",
    "away": "UCLA",
    "home": "USC",
    "tv": "FOX",
    "time": "5:30 PM"
  },
  {
    "date": "2027-02-14",
    "away": "Washington",
    "home": "Ohio State",
    "tv": "FS1",
    "time": "1:00 PM"
  },
  {
    "date": "2027-02-16",
    "away": "Rutgers",
    "home": "Nebraska",
    "tv": "BTN",
    "time": "7:00 PM"
  },
  {
    "date": "2027-02-16",
    "away": "Purdue",
    "home": "Indiana",
    "tv": "Peacock",
    "time": "7:00 PM"
  },
  {
    "date": "2027-02-16",
    "away": "Michigan",
    "home": "Minnesota",
    "tv": "FS1",
    "time": "8:00 PM"
  },
  {
    "date": "2027-02-16",
    "away": "Michigan State",
    "home": "Iowa",
    "tv": "Peacock",
    "time": "9:00 PM"
  },
  {
    "date": "2027-02-16",
    "away": "Northwestern",
    "home": "Illinois",
    "tv": "BTN",
    "time": "9:00 PM"
  },
  {
    "date": "2027-02-17",
    "away": "Washington",
    "home": "Penn State",
    "tv": "BTN",
    "time": "7:00 PM"
  },
  {
    "date": "2027-02-17",
    "away": "Maryland",
    "home": "Oregon",
    "tv": "BTN",
    "time": "9:00 PM"
  },
  {
    "date": "2027-02-17",
    "away": "Ohio State",
    "home": "UCLA",
    "tv": "BTN",
    "time": "11:00 PM"
  },
  {
    "date": "2027-02-19",
    "away": "Indiana",
    "home": "Wisconsin",
    "tv": "FS1",
    "time": "8:00 PM"
  },
  {
    "date": "2027-02-20",
    "away": "Iowa",
    "home": "Michigan",
    "tv": "CBS",
    "time": "1:00 PM"
  },
  {
    "date": "2027-02-20",
    "away": "Penn State",
    "home": "Rutgers",
    "tv": "Peacock",
    "time": "1:00 PM"
  },
  {
    "date": "2027-02-20",
    "away": "Ohio State",
    "home": "USC",
    "tv": "NBC",
    "time": "3:00 PM"
  },
  {
    "date": "2027-02-20",
    "away": "Maryland",
    "home": "Washington",
    "tv": "Peacock",
    "time": "5:00 PM"
  },
  {
    "date": "2027-02-20",
    "away": "Illinois",
    "home": "Oregon",
    "tv": "FOX",
    "time": "5:00 PM"
  },
  {
    "date": "2027-02-20",
    "away": "Nebraska",
    "home": "Michigan State",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-02-21",
    "away": "UCLA",
    "home": "Purdue",
    "tv": "CBS",
    "time": "1:00 PM"
  },
  {
    "date": "2027-02-21",
    "away": "Northwestern",
    "home": "Minnesota",
    "tv": "Peacock",
    "time": "2:00 PM"
  },
  {
    "date": "2027-02-23",
    "away": "Michigan",
    "home": "Penn State",
    "tv": "FS1",
    "time": "6:00 PM"
  },
  {
    "date": "2027-02-23",
    "away": "Michigan State",
    "home": "Indiana",
    "tv": "Peacock",
    "time": "7:00 PM"
  },
  {
    "date": "2027-02-23",
    "away": "USC",
    "home": "Nebraska",
    "tv": "Peacock",
    "time": "9:00 PM"
  },
  {
    "date": "2027-02-23",
    "away": "Illinois",
    "home": "Washington",
    "tv": "FS1",
    "time": "10:00 PM"
  },
  {
    "date": "2027-02-24",
    "away": "Minnesota",
    "home": "Maryland",
    "tv": "BTN",
    "time": "6:30 PM"
  },
  {
    "date": "2027-02-24",
    "away": "UCLA",
    "home": "Northwestern",
    "tv": "BTN",
    "time": "8:30 PM"
  },
  {
    "date": "2027-02-24",
    "away": "Iowa",
    "home": "Wisconsin",
    "tv": "FS1",
    "time": "8:30 PM"
  },
  {
    "date": "2027-02-24",
    "away": "Purdue",
    "home": "Oregon",
    "tv": "BTN",
    "time": "10:30 PM"
  },
  {
    "date": "2027-02-25",
    "away": "Rutgers",
    "home": "Ohio State",
    "tv": "FS1",
    "time": "6:30 PM"
  },
  {
    "date": "2027-02-26",
    "away": "Michigan",
    "home": "Michigan State",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-02-27",
    "away": "Minnesota",
    "home": "Iowa",
    "tv": "BTN",
    "time": "2:00 PM"
  },
  {
    "date": "2027-02-27",
    "away": "Nebraska",
    "home": "Northwestern",
    "tv": "FOX",
    "time": "3:00 PM"
  },
  {
    "date": "2027-02-27",
    "away": "Oregon",
    "home": "USC",
    "tv": "FS1",
    "time": "6:00 PM"
  },
  {
    "date": "2027-02-27",
    "away": "Purdue",
    "home": "Washington",
    "tv": "BTN",
    "time": "8:30 PM"
  },
  {
    "date": "2027-02-27",
    "away": "Penn State",
    "home": "UCLA",
    "tv": "BTN",
    "time": "10:30 PM"
  },
  {
    "date": "2027-02-28",
    "away": "Wisconsin",
    "home": "Illinois",
    "tv": "CBS",
    "time": "1:30 PM"
  },
  {
    "date": "2027-02-28",
    "away": "Ohio State",
    "home": "Indiana",
    "tv": "CBS",
    "time": "3:45 PM"
  },
  {
    "date": "2027-02-28",
    "away": "Maryland",
    "home": "Rutgers",
    "tv": "Peacock",
    "time": "5:00 PM"
  },
  {
    "date": "2027-03-02",
    "away": "Washington",
    "home": "Iowa",
    "tv": "BTN",
    "time": "7:00 PM"
  },
  {
    "date": "2027-03-02",
    "away": "Michigan State",
    "home": "Northwestern",
    "tv": "FS1",
    "time": "8:30 PM"
  },
  {
    "date": "2027-03-02",
    "away": "Penn State",
    "home": "USC",
    "tv": "BTN",
    "time": "9:00 PM"
  },
  {
    "date": "2027-03-03",
    "away": "Illinois",
    "home": "Rutgers",
    "tv": "BTN",
    "time": "6:30 PM"
  },
  {
    "date": "2027-03-03",
    "away": "Nebraska",
    "home": "Wisconsin",
    "tv": "BTN",
    "time": "8:30 PM"
  },
  {
    "date": "2027-03-03",
    "away": "UCLA",
    "home": "Oregon",
    "tv": "BTN",
    "time": "10:30 PM"
  },
  {
    "date": "2027-03-04",
    "away": "Maryland",
    "home": "Michigan",
    "tv": "FS1",
    "time": "6:30 PM"
  },
  {
    "date": "2027-03-04",
    "away": "Ohio State",
    "home": "Minnesota",
    "tv": "FS1",
    "time": "8:30 PM"
  },
  {
    "date": "2027-03-05",
    "away": "Indiana",
    "home": "Purdue",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-03-06",
    "away": "Wisconsin",
    "home": "Michigan State",
    "tv": "CBS",
    "time": "3:45 PM"
  },
  {
    "date": "2027-03-06",
    "away": "USC",
    "home": "UCLA",
    "tv": "FOX",
    "time": "5:30 PM"
  },
  {
    "date": "2027-03-06",
    "away": "Iowa",
    "home": "Illinois",
    "tv": "FOX",
    "time": "8:00 PM"
  },
  {
    "date": "2027-03-06",
    "away": "Oregon",
    "home": "Washington",
    "tv": "FS1",
    "time": "10:00 PM"
  },
  {
    "date": "2027-03-07",
    "away": "Northwestern",
    "home": "Maryland",
    "tv": "BTN",
    "time": "1:00 PM"
  },
  {
    "date": "2027-03-07",
    "away": "Michigan",
    "home": "Ohio State",
    "tv": "CBS",
    "time": "2:15 PM"
  },
  {
    "date": "2027-03-07",
    "away": "Rutgers",
    "home": "Penn State",
    "tv": "BTN",
    "time": "3:00 PM"
  },
  {
    "date": "2027-03-07",
    "away": "Minnesota",
    "home": "Nebraska",
    "tv": "FS1",
    "time": "7:00 PM"
  }
];
const teams = ["All Teams", ...Array.from(new Set(games.flatMap(g=>[g.away,g.home]))).sort()];
const months = [{id:"all",name:"All Months"},{id:"2026-12",name:"December"},{id:"2027-01",name:"January"},{id:"2027-02",name:"February"},{id:"2027-03",name:"March"}];
const networks = ["All Networks",...Array.from(new Set(games.map(g=>g.tv))).sort()];
const dateLabel = (date:string) => new Date(date+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
export default function Schedule(){
 const [team,setTeam]=useState("All Teams");
 const [month,setMonth]=useState("all");
 const [network,setNetwork]=useState("All Networks");
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>games.filter(g=>(team==="All Teams"||g.away===team||g.home===team)&&(month==="all"||g.date.startsWith(month))&&(network==="All Networks"||g.tv===network)&&(`${g.away} ${g.home}`.toLowerCase().includes(query.toLowerCase()))),[team,month,network,query]);
 const grouped=filtered.reduce<Record<string,Game[]>>((acc,g)=>{(acc[g.date]??=[]).push(g);return acc;},{});
 return <main className="min-h-screen bg-slate-950 text-white px-4 py-8 sm:px-8"><div className="mx-auto max-w-6xl">
  <a href="/" className="text-sky-300 underline">← Homepage</a>
  <h1 className="mt-5 text-3xl sm:text-4xl font-bold">2027 Big Ten Basketball Schedule</h1>
  <p className="mt-2 text-slate-300">Men's regular-season conference games • December 30, 2026 to March 7, 2027 • All times Eastern</p>
  <div className="mt-6 grid gap-4 rounded-xl bg-slate-800 p-4 sm:grid-cols-2 lg:grid-cols-4">
   <label className="block text-sm font-semibold">Team<select className="mt-2 w-full rounded bg-white p-3 text-slate-900" value={team} onChange={e=>setTeam(e.target.value)}>{teams.map(t=><option key={t}>{t}</option>)}</select></label>
   <label className="block text-sm font-semibold">Month<select className="mt-2 w-full rounded bg-white p-3 text-slate-900" value={month} onChange={e=>setMonth(e.target.value)}>{months.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label>
   <label className="block text-sm font-semibold">TV network<select className="mt-2 w-full rounded bg-white p-3 text-slate-900" value={network} onChange={e=>setNetwork(e.target.value)}>{networks.map(n=><option key={n}>{n}</option>)}</select></label>
   <label className="block text-sm font-semibold">Find matchup<input className="mt-2 w-full rounded bg-white p-3 text-slate-900" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Purdue" /></label>
  </div>
  <div className="mt-4 flex items-center justify-between gap-3"><p className="text-slate-300" aria-live="polite">{filtered.length} games shown</p><button type="button" className="rounded border border-slate-500 px-4 py-2 hover:bg-slate-800" onClick={()=>{setTeam("All Teams");setMonth("all");setNetwork("All Networks");setQuery("");}}>Clear filters</button></div>
  {Object.entries(grouped).map(([date,items])=><section key={date} className="mt-7 overflow-hidden rounded-xl border border-slate-700"><h2 className="bg-slate-800 px-4 py-3 text-lg font-bold text-yellow-300">{dateLabel(date)}</h2><div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left"><thead className="bg-slate-900 text-slate-300"><tr><th className="p-3">Matchup (away at home)</th><th className="p-3">Time (ET)</th><th className="p-3">TV / Streaming</th></tr></thead><tbody>{items.map(g=><tr key={g.away+g.home} className="border-t border-slate-700 even:bg-slate-900"><td className="p-3 font-medium">{g.away} at {g.home}</td><td className="p-3 whitespace-nowrap">{g.time}</td><td className="p-3 whitespace-nowrap">{g.tv}</td></tr>)}</tbody></table></div></section>)}
  {filtered.length===0&&<p className="mt-8 rounded-lg bg-slate-800 p-6">No games match these filters. Try clearing a filter.</p>}
  <p className="mt-8 text-sm text-slate-400">Source: Big Ten Conference 2026–27 men's basketball television schedule (published October 2026). Broadcast assignments and tipoff times may change; check the conference or team website before game day. Times shown exactly as published, including multiple possible tipoff times where not finalized. Big Ten Tournament excluded.</p>
  <a className="mt-4 inline-block text-sky-300 underline" href="https://s3.amazonaws.com/sidearm.sites/bigtensports.sidearmsports.com/documents/2026/10/6/2026_27_Big_Ten_MBB_TV_Schedule_Release.pdf" target="_blank" rel="noopener noreferrer">Official Big Ten schedule (PDF)</a>
 </div></main>;
}
