// "As it is written": New Testament words and where they are written. 'NT>OT|kind|note'
// q quotes the passage, f says it was fulfilled, r uses its words without saying so, p points to the prophets or the Scriptures without naming a passage, u the source is not certain
const Q=`
Matt 1:22-23>Isa 7:14|f
Matt 2:5-6>Mic 5:2|q
Matt 2:15>Hos 11:1|f
Matt 2:17-18>Jer 31:15|f
Matt 2:23>Isa 11:1; 53:3; Ps 22:6|u|No verse in the Old Testament says this in so many words. Matthew says "the prophets", more than one. These are passages to weigh: the branch from Jesse's roots, and the One who was despised.
Matt 3:3>Isa 40:3|q
Matt 4:4>Deut 8:3|q
Matt 4:6>Ps 91:11-12|q|The devil quotes this one. He leaves out the words "in all your ways", and Jesus answers with Scripture.
Matt 4:7>Deut 6:16|q
Matt 4:10>Deut 6:13|q
Matt 4:14-16>Isa 9:1-2|f
Matt 5:5>Ps 37:11|r
Matt 5:21>Ex 20:13; Deut 5:17|q
Matt 5:27>Ex 20:14; Deut 5:18|q
Matt 5:31>Deut 24:1|q
Matt 5:33>Lev 19:12; Num 30:2; Deut 23:21-23|q
Matt 5:38>Ex 21:24; Lev 24:20; Deut 19:21|q
Matt 5:43>Lev 19:18|q|The Law says to love your neighbor. The words "hate your enemy" are not written there.
Matt 7:12>Lev 19:18|p
Matt 7:23>Ps 6:8|r
Matt 8:4>Lev 14:2-20|p
Matt 8:17>Isa 53:4|f
Matt 9:13>Hos 6:6|q
Matt 10:35-36>Mic 7:6|r
Matt 11:5>Isa 35:5-6; 61:1|r
Matt 11:10>Mal 3:1|q
Matt 11:14>Mal 4:5-6|p
Matt 11:23>Isa 14:13-15|r
Matt 11:29>Jer 6:16|r
Matt 12:3-4>1 Sam 21:1-6|p
Matt 12:5>Num 28:9-10|p
Matt 12:7>Hos 6:6|q
Matt 12:17-21>Isa 42:1-4|f
Matt 12:40>Jonah 1:17|q
Matt 13:14-15>Isa 6:9-10|f
Matt 13:35>Ps 78:2|f
Matt 13:43>Dan 12:3|r
Matt 15:4>Ex 20:12; 21:17|q
Matt 15:7-9>Isa 29:13|q
Matt 16:4>Jonah 1:17|p
Matt 16:27>Ps 62:12|r
Matt 17:10-12>Mal 4:5-6|p
Matt 18:16>Deut 19:15|q
Matt 19:4-5>Gen 1:27; 2:24|q
Matt 19:7>Deut 24:1|q
Matt 19:18-19>Ex 20:12-16; Lev 19:18|q
Matt 21:4-5>Zech 9:9; Isa 62:11|f
Matt 21:9>Ps 118:25-26|q
Matt 21:13>Isa 56:7; Jer 7:11|q
Matt 21:16>Ps 8:2|q
Matt 21:33>Isa 5:1-2|r
Matt 21:42>Ps 118:22-23|q
Matt 22:24>Deut 25:5|q
Matt 22:31-32>Ex 3:6|q
Matt 22:37>Deut 6:5|q
Matt 22:39>Lev 19:18|q
Matt 22:43-44>Ps 110:1|q
Matt 23:38>Jer 22:5|r
Matt 23:39>Ps 118:26|q
Matt 24:15>Dan 9:27; 11:31; 12:11|q
Matt 24:21>Dan 12:1|r
Matt 24:29>Isa 13:10; 34:4|r
Matt 24:30>Dan 7:13; Zech 12:10|r
Matt 26:24>Ps 41:9; Isa 53:7-8|p
Matt 26:28>Ex 24:8; Jer 31:31|r
Matt 26:31>Zech 13:7|q
Matt 26:38>Ps 42:5|r
Matt 26:54>Isa 53:7-12; Zech 13:7|p
Matt 26:56>Isa 53:7-12; Zech 13:7|p
Matt 26:64>Ps 110:1; Dan 7:13|r
Matt 27:9-10>Zech 11:12-13; Jer 32:6-9|f|Matthew names Jeremiah. The thirty pieces and the potter are written in Zechariah, and Jeremiah tells of buying a field for silver.
Matt 27:34>Ps 69:21|r
Matt 27:35>Ps 22:18|r
Matt 27:39>Ps 22:7|r
Matt 27:43>Ps 22:8|r
Matt 27:46>Ps 22:1|q
Matt 27:48>Ps 69:21|r
Mark 1:2-3>Mal 3:1; Isa 40:3|q
Mark 1:44>Lev 14:2-20|p
Mark 2:25-26>1 Sam 21:1-6|p
Mark 4:12>Isa 6:9-10|q
Mark 7:6-7>Isa 29:13|q
Mark 7:10>Ex 20:12; 21:17|q
Mark 8:18>Jer 5:21; Ezek 12:2|r
Mark 9:11-12>Mal 4:5-6; Isa 53:3; Ps 22:6-7|p
Mark 9:13>1 Kings 19:2; 19:10|p|Jesus speaks of what was done to John. Scripture tells how Jezebel sought Elijah's life.
Mark 9:48>Isa 66:24|q
Mark 10:4>Deut 24:1|q
Mark 10:6-8>Gen 1:27; 2:24|q
Mark 10:19>Ex 20:12-16|q
Mark 11:9>Ps 118:25-26|q
Mark 11:17>Isa 56:7; Jer 7:11|q
Mark 12:1>Isa 5:1-2|r
Mark 12:10-11>Ps 118:22-23|q
Mark 12:19>Deut 25:5|q
Mark 12:26>Ex 3:6|q
Mark 12:29-30>Deut 6:4-5|q
Mark 12:31>Lev 19:18|q
Mark 12:32-33>Deut 4:35; 6:5; 1 Sam 15:22|r
Mark 12:36>Ps 110:1|q
Mark 13:14>Dan 9:27; 11:31; 12:11|q
Mark 13:24-25>Isa 13:10; 34:4|r
Mark 13:26>Dan 7:13|r
Mark 14:21>Ps 41:9; Isa 53:7-8|p
Mark 14:24>Ex 24:8; Jer 31:31|r
Mark 14:27>Zech 13:7|q
Mark 14:49>Isa 53:7-12; Zech 13:7|p
Mark 14:62>Ps 110:1; Dan 7:13|r
Mark 15:24>Ps 22:18|r
Mark 15:28>Isa 53:12|f
Mark 15:34>Ps 22:1|q
Mark 15:36>Ps 69:21|r
Mark 16:19>Ps 110:1|r
Luke 1:17>Mal 4:5-6|q
Luke 1:32-33>2 Sam 7:12-16; Isa 9:7|r
Luke 1:37>Gen 18:14|r
Luke 1:50>Ps 103:17|r
Luke 1:53>Ps 107:9|r
Luke 1:54-55>Gen 17:7; 22:17-18; Mic 7:20|p
Luke 1:69-71>2 Sam 7:12-13; Ps 106:10; 132:17; Jer 23:5-6|p
Luke 1:72-73>Gen 22:16-18; Ps 105:8-9|p
Luke 1:76>Mal 3:1; Isa 40:3|r
Luke 1:78-79>Mal 4:2; Isa 9:2|r
Luke 2:22-23>Ex 13:2; 13:12|q
Luke 2:24>Lev 12:8|q
Luke 2:30-32>Isa 42:6; 49:6; 52:10|r
Luke 2:34>Isa 8:14|r
Luke 3:4-6>Isa 40:3-5|q
Luke 4:4>Deut 8:3|q
Luke 4:8>Deut 6:13|q
Luke 4:10-11>Ps 91:11-12|q
Luke 4:12>Deut 6:16|q
Luke 4:17-21>Isa 61:1-2; 58:6|f
Luke 4:25-26>1 Kings 17:1; 17:8-16|p
Luke 4:27>2 Kings 5:1-14|p
Luke 5:14>Lev 14:2-20|p
Luke 6:3-4>1 Sam 21:1-6|p
Luke 7:22>Isa 35:5-6; 61:1|r
Luke 7:27>Mal 3:1|q
Luke 8:10>Isa 6:9|q
Luke 10:15>Isa 14:13-15|r
Luke 10:26-27>Deut 6:5; Lev 19:18|q
Luke 10:28>Lev 18:5|r
Luke 11:29-30>Jonah 1:17; 3:4-5|p
Luke 11:49>2 Chr 24:19; 36:15-16|u|No Old Testament verse has these words. The passages here tell how God sent prophets and how they were treated.
Luke 12:53>Mic 7:6|r
Luke 13:27>Ps 6:8|r
Luke 13:35>Ps 118:26; Jer 22:5|q
Luke 18:20>Ex 20:12-16|q
Luke 18:31-33>Ps 22:6-8; Isa 50:6; 53:3-12|p
Luke 19:38>Ps 118:26|q
Luke 19:46>Isa 56:7; Jer 7:11|q
Luke 20:9>Isa 5:1-2|r
Luke 20:17>Ps 118:22|q
Luke 20:18>Isa 8:14-15; Dan 2:34-35|r
Luke 20:28>Deut 25:5|q
Luke 20:37>Ex 3:6|q
Luke 20:42-43>Ps 110:1|q
Luke 21:22>Dan 9:26-27; Hos 9:7|p
Luke 21:27>Dan 7:13|r
Luke 22:20>Ex 24:8; Jer 31:31|r
Luke 22:37>Isa 53:12|f
Luke 22:69>Ps 110:1|r
Luke 23:30>Hos 10:8|r
Luke 23:34>Ps 22:18|r
Luke 23:35>Ps 22:7-8|r
Luke 23:36>Ps 69:21|r
Luke 23:46>Ps 31:5|q
Luke 24:25-27>Deut 18:15; Ps 16:10; 22:1; 110:1; Isa 53:4-12|p|Luke does not list what Jesus opened to them. These are passages that Jesus or His apostles apply to Him elsewhere.
Luke 24:44-47>Ps 16:10; Isa 49:6; 53:5-12; Hos 6:2; Jonah 1:17|p|Luke does not list them. Jesus Himself gives Jonah as the sign of the three days. Hosea speaks of the third day, though no New Testament writer quotes it.
John 1:23>Isa 40:3|q
John 1:21>Deut 18:15; Mal 4:5|p
John 1:45>Deut 18:15-18; Isa 9:6-7; Jer 23:5; Mic 5:2|p
John 1:51>Gen 28:12|r
John 2:17>Ps 69:9|q
John 2:22>Ps 16:10|p
John 3:14>Num 21:8-9|p
John 5:39>Deut 18:15-18; Isa 53:4-12|p
John 5:46-47>Deut 18:15-19|p
John 6:14>Deut 18:15-18|p
John 6:31>Ex 16:4; Ps 78:24|q
John 6:45>Isa 54:13; Jer 31:34|q
John 7:22>Gen 17:10-12; Lev 12:3|p
John 7:38>Isa 44:3; 58:11; Ezek 47:1; Zech 14:8|u|Jesus says "as the Scripture has said". No single verse has these exact words. These are the passages about the water God would give.
John 7:40>Deut 18:15-18|p
John 7:42>2 Sam 7:12; Ps 89:3-4; Mic 5:2|p
John 8:5>Lev 20:10; Deut 22:22-24|p
John 8:17>Deut 17:6; 19:15|q
John 10:34>Ps 82:6|q
John 12:13>Ps 118:25-26|q
John 12:14-15>Zech 9:9|q
John 12:34>Ps 89:36-37; Isa 9:7; Dan 7:14|p
John 12:38>Isa 53:1|f
John 12:39-41>Isa 6:1; 6:9-10|q
John 13:18>Ps 41:9|f
John 15:25>Ps 35:19; 69:4|f
John 17:12>Ps 41:9; 109:8|p
John 18:9>John 6:39; 17:12|f|These are the words of Jesus Himself, and John says they were fulfilled.
John 18:32>John 3:14; 12:32-33|f|These are the words of Jesus Himself, and John says they were fulfilled.
John 19:24>Ps 22:18|f
John 19:28-29>Ps 22:15; 69:21|p
John 19:36>Ex 12:46; Num 9:12; Ps 34:20|f
John 19:37>Zech 12:10|f
John 20:9>Ps 16:10|p
Acts 1:16>Ps 41:9|p
Acts 1:20>Ps 69:25; 109:8|q
Acts 2:16-21>Joel 2:28-32|q
Acts 2:25-28>Ps 16:8-11|q
Acts 2:30>2 Sam 7:12-13; Ps 132:11|p
Acts 2:31>Ps 16:10|q
Acts 2:34-35>Ps 110:1|q
Acts 2:39>Isa 57:19; Joel 2:32|r
Acts 3:13>Ex 3:6|r
Acts 3:18>Ps 22:1-18; Isa 53:3-12|p
Acts 3:21>Isa 65:17; Joel 2:25; Amos 9:11-15|p
Acts 3:22-23>Deut 18:15-19|q
Acts 3:24>2 Sam 7:12-16; Jer 31:31-34|p
Acts 3:25>Gen 12:3; 22:18|q
Acts 4:11>Ps 118:22|q
Acts 4:24>Ex 20:11; Ps 146:6|r
Acts 4:25-26>Ps 2:1-2|q
Acts 7:3>Gen 12:1|q
Acts 7:5>Gen 17:8|q
Acts 7:6-7>Gen 15:13-14; Ex 3:12|q
Acts 7:18>Ex 1:8|q
Acts 7:26-28>Ex 2:13-14|q
Acts 7:30>Ex 3:1-2|p
Acts 7:32>Ex 3:6|q
Acts 7:33-34>Ex 3:5; 3:7-10|q
Acts 7:35>Ex 2:14|q
Acts 7:37>Deut 18:15|q
Acts 7:40>Ex 32:1|q
Acts 7:42-43>Amos 5:25-27|q
Acts 7:48-50>Isa 66:1-2|q
Acts 7:52>2 Chr 24:20-21; 36:15-16|p
Acts 8:32-33>Isa 53:7-8|q
Acts 10:43>Isa 53:5-6; 53:11; Jer 31:34|p
Acts 13:22>1 Sam 13:14; Ps 89:20|q
Acts 13:27-29>Deut 21:22-23; Isa 53:3-9|p
Acts 13:33>Ps 2:7|q
Acts 13:34>Isa 55:3|q
Acts 13:35>Ps 16:10|q
Acts 13:40-41>Hab 1:5|q
Acts 13:47>Isa 49:6|q
Acts 14:15>Ex 20:11; Ps 146:6|r
Acts 15:15-18>Amos 9:11-12|q
Acts 17:2-3>Ps 16:10; Isa 53:5-10|p
Acts 17:31>Ps 9:8; 96:13|r
Acts 18:28>Deut 18:15; Ps 110:1; Isa 53:4-12|p
Acts 23:5>Ex 22:28|q
Acts 26:18>Isa 42:6-7|r
Acts 26:22-23>Ps 16:10; Isa 49:6; 53:4-10|p
Acts 28:23>Deut 18:15; Ps 16:10; Isa 53:4-12|p
Acts 28:25-27>Isa 6:9-10|q
Rom 1:2-3>2 Sam 7:12-14; Jer 23:5-6|p
Rom 1:17>Hab 2:4|q
Rom 2:6>Ps 62:12; Prov 24:12|r
Rom 2:24>Isa 52:5; Ezek 36:20-22|q
Rom 3:4>Ps 51:4|q
Rom 3:10-12>Ps 14:1-3|q
Rom 3:13>Ps 5:9; 140:3|q
Rom 3:14>Ps 10:7|q
Rom 3:15-17>Isa 59:7-8|q
Rom 3:18>Ps 36:1|q
Rom 3:20>Ps 143:2|r
Rom 3:21>Gen 15:6; Hab 2:4|p|Paul says the Law and the Prophets bear witness. He names no passage here. He quotes both of these elsewhere in this letter, one from the Law and one from the Prophets.
Rom 4:3>Gen 15:6|q
Rom 4:6-8>Ps 32:1-2|q
Rom 4:9-11>Gen 15:6; 17:10-11|p
Rom 4:17>Gen 17:5|q
Rom 4:18>Gen 15:5|q
Rom 4:22-23>Gen 15:6|q
Rom 7:7>Ex 20:17; Deut 5:21|q
Rom 8:33-34>Isa 50:8-9|r
Rom 8:36>Ps 44:22|q
Rom 9:7>Gen 21:12|q
Rom 9:9>Gen 18:10; 18:14|q
Rom 9:12>Gen 25:23|q
Rom 9:13>Mal 1:2-3|q
Rom 9:15>Ex 33:19|q
Rom 9:17>Ex 9:16|q
Rom 9:20>Isa 29:16; 45:9|r
Rom 9:25>Hos 2:23|q
Rom 9:26>Hos 1:10|q
Rom 9:27-28>Isa 10:22-23|q
Rom 9:29>Isa 1:9|q
Rom 9:33>Isa 8:14; 28:16|q
Rom 10:5>Lev 18:5|q
Rom 10:6-8>Deut 30:12-14|q
Rom 10:11>Isa 28:16|q
Rom 10:13>Joel 2:32|q
Rom 10:15>Isa 52:7|q
Rom 10:16>Isa 53:1|q
Rom 10:18>Ps 19:4|q
Rom 10:19>Deut 32:21|q
Rom 10:20>Isa 65:1|q
Rom 10:21>Isa 65:2|q
Rom 11:2-4>1 Kings 19:10; 19:14; 19:18|q
Rom 11:8>Deut 29:4; Isa 29:10|q
Rom 11:9-10>Ps 69:22-23|q
Rom 11:26-27>Isa 59:20-21; 27:9|q
Rom 11:34>Isa 40:13|q
Rom 11:35>Job 41:11|q
Rom 12:16>Prov 3:7|r
Rom 12:19>Deut 32:35|q
Rom 12:20>Prov 25:21-22|q
Rom 13:9>Ex 20:13-17; Lev 19:18|q
Rom 14:11>Isa 45:23|q
Rom 15:3>Ps 69:9|q
Rom 15:9>Ps 18:49|q
Rom 15:10>Deut 32:43|q
Rom 15:11>Ps 117:1|q
Rom 15:12>Isa 11:10|q
Rom 15:21>Isa 52:15|q
Rom 16:20>Gen 3:15|r
1 Cor 1:19>Isa 29:14|q
1 Cor 1:31>Jer 9:23-24|q
1 Cor 2:9>Isa 64:4|q|The wording is not the same as Isaiah's, but no other verse is closer.
1 Cor 2:16>Isa 40:13|q
1 Cor 3:19>Job 5:13|q
1 Cor 3:20>Ps 94:11|q
1 Cor 5:13>Deut 17:7|q
1 Cor 6:16>Gen 2:24|q
1 Cor 9:9>Deut 25:4|q
1 Cor 10:7>Ex 32:6|q
1 Cor 10:8-10>Num 14:2; 16:41-49; 21:5-6; 25:1-9|p
1 Cor 10:20>Deut 32:17|r
1 Cor 10:22>Deut 32:21|r
1 Cor 10:26>Ps 24:1|q
1 Cor 14:21>Isa 28:11-12|q
1 Cor 14:25>Isa 45:14|r
1 Cor 14:34>Gen 3:16|u|Paul says "as the law also says" and quotes no verse. Genesis 3:16 is the one most often pointed to, but he does not say so.
1 Cor 15:3>Isa 53:5-12|p
1 Cor 15:4>Ps 16:10; Hos 6:2; Jonah 1:17|p|Paul names no passage here. He preaches the resurrection from Psalm 16 in Acts 13:35, and Jesus gives Jonah as the sign of the three days.
1 Cor 15:25>Ps 110:1|r
1 Cor 15:27>Ps 8:6|q
1 Cor 15:32>Isa 22:13|q
1 Cor 15:45>Gen 2:7|q
1 Cor 15:54>Isa 25:8|q
1 Cor 15:55>Hos 13:14|q
2 Cor 3:3>Jer 31:33; Ezek 36:26|r
2 Cor 3:7-13>Ex 34:29-35|p
2 Cor 3:16>Ex 34:34|r
2 Cor 4:6>Gen 1:3|q
2 Cor 4:13>Ps 116:10|q
2 Cor 5:17>Isa 43:18-19|r
2 Cor 6:2>Isa 49:8|q
2 Cor 6:16>Lev 26:11-12; Ezek 37:27|q
2 Cor 6:17>Isa 52:11; Ezek 20:34|q
2 Cor 6:18>2 Sam 7:14; Isa 43:6|q
2 Cor 8:15>Ex 16:18|q
2 Cor 8:21>Prov 3:4|r
2 Cor 9:9>Ps 112:9|q
2 Cor 9:10>Isa 55:10; Hos 10:12|r
2 Cor 10:17>Jer 9:23-24|q
2 Cor 13:1>Deut 19:15|q
Gal 2:16>Ps 143:2|r
Gal 3:6>Gen 15:6|q
Gal 3:8>Gen 12:3; 22:18|q
Gal 3:10>Deut 27:26|q
Gal 3:11>Hab 2:4|q
Gal 3:12>Lev 18:5|q
Gal 3:13>Deut 21:23|q
Gal 3:16>Gen 13:15; 17:7-8; 22:18|q
Gal 4:22-23>Gen 16:15; 21:1-3|p
Gal 4:27>Isa 54:1|q
Gal 4:30>Gen 21:10|q
Gal 5:14>Lev 19:18|q
Eph 1:20>Ps 110:1|r
Eph 1:22>Ps 8:6|r
Eph 2:17>Isa 57:19; 52:7|r
Eph 2:20>Isa 28:16|r
Eph 4:8>Ps 68:18|q|The psalm says He received gifts. Paul says He gave them.
Eph 4:25>Zech 8:16|r
Eph 4:26>Ps 4:4|r
Eph 5:14>Isa 26:19; 60:1|u|Paul writes "he says", but no Old Testament verse has these words. These two in Isaiah are the closest.
Eph 5:31>Gen 2:24|q
Eph 6:2-3>Ex 20:12; Deut 5:16|q
Eph 6:14-17>Isa 11:5; 52:7; 59:17|r
Phil 1:19>Job 13:16|r
Phil 2:10-11>Isa 45:23|r
Phil 2:15>Deut 32:5|r
Col 2:22>Isa 29:13|r
Col 3:1>Ps 110:1|r
1 Thess 5:8>Isa 59:17|r
2 Thess 1:9>Isa 2:10|r
2 Thess 2:4>Dan 11:36|r
2 Thess 2:8>Isa 11:4|r
1 Tim 5:18>Deut 25:4; Luke 10:7|q|The second half is not in the Old Testament. The words are those of Jesus in Luke.
1 Tim 5:19>Deut 19:15|r
2 Tim 2:19>Num 16:5; 16:26; Isa 52:11|q|The first half is close to what Moses said to Korah. The second half is not found word for word.
2 Tim 3:8>Ex 7:11|p|Exodus tells of Pharaoh's magicians but does not give their names.
2 Tim 4:14>Ps 62:12|r
Titus 2:14>Ex 19:5; Ps 130:8|r
Heb 1:5>2 Sam 7:14; Ps 2:7|q
Heb 1:6>Deut 32:43; Ps 97:7|q|These words stand in the old Greek text of Deuteronomy 32:43. Our English Bibles follow the Hebrew, which is shorter there. Psalm 97:7 is close.
Heb 1:7>Ps 104:4|q
Heb 1:8-9>Ps 45:6-7|q
Heb 1:10-12>Ps 102:25-27|q
Heb 1:13>Ps 110:1|q
Heb 2:6-8>Ps 8:4-6|q
Heb 2:12>Ps 22:22|q
Heb 2:13>Isa 8:17-18|q
Heb 3:2-5>Num 12:7|r
Heb 3:7-11>Ps 95:7-11|q
Heb 3:15>Ps 95:7-8|q
Heb 4:3>Ps 95:11|q
Heb 4:4>Gen 2:2|q
Heb 4:5>Ps 95:11|q
Heb 4:7>Ps 95:7-8|q
Heb 5:5>Ps 2:7|q
Heb 5:6>Ps 110:4|q
Heb 6:13-14>Gen 22:16-17|q
Heb 7:1-2>Gen 14:17-20|p
Heb 7:17>Ps 110:4|q
Heb 7:21>Ps 110:4|q
Heb 8:1>Ps 110:1|r
Heb 8:5>Ex 25:40|q
Heb 8:8-12>Jer 31:31-34|q
Heb 9:19-20>Ex 24:3-8|q
Heb 10:5-7>Ps 40:6-8|q|The psalm says "You have opened my ears". Hebrews follows the old Greek text, "you prepared a body for me".
Heb 10:12-13>Ps 110:1|r
Heb 10:15-17>Jer 31:33-34|q
Heb 10:28>Deut 17:6|r
Heb 10:30>Deut 32:35-36|q
Heb 10:37-38>Hab 2:3-4|q
Heb 11:5>Gen 5:24|r
Heb 11:18>Gen 21:12|q
Heb 11:21>Gen 47:31; 48:15-16|r
Heb 12:5-6>Prov 3:11-12|q
Heb 12:13>Prov 4:26|r
Heb 12:20>Ex 19:12-13|q
Heb 12:21>Deut 9:19|r|In Deuteronomy Moses speaks of his fear after the golden calf.
Heb 12:26>Hag 2:6|q
Heb 12:29>Deut 4:24|q
Heb 13:5>Deut 31:6; Josh 1:5|q
Heb 13:6>Ps 118:6|q
James 1:10-11>Isa 40:6-8|r
James 2:8>Lev 19:18|q
James 2:11>Ex 20:13-14|q
James 2:23>Gen 15:6; Isa 41:8|f
James 4:5>Ex 20:5; 34:14; Zech 8:2|u|James says "the Scripture says", but no verse has these words. These passages speak of God's jealousy for His people.
James 4:6>Prov 3:34|q
James 5:11>Job 1:20-22; 42:10-12|p
James 5:17-18>1 Kings 17:1; 18:41-45|p
1 Pet 1:10-12>Ps 22:1-18; Isa 53:3-12|p
1 Pet 1:16>Lev 11:44-45; 19:2|q
1 Pet 1:24-25>Isa 40:6-8|q
1 Pet 2:3>Ps 34:8|r
1 Pet 2:6>Isa 28:16|q
1 Pet 2:7>Ps 118:22|q
1 Pet 2:8>Isa 8:14|q
1 Pet 2:9>Ex 19:5-6; Isa 43:20-21|r
1 Pet 2:10>Hos 1:10; 2:23|r
1 Pet 2:22>Isa 53:9|r
1 Pet 2:24-25>Isa 53:4-6|r
1 Pet 3:10-12>Ps 34:12-16|q
1 Pet 3:14-15>Isa 8:12-13|r
1 Pet 4:8>Prov 10:12|r
1 Pet 4:18>Prov 11:31|r
1 Pet 5:5>Prov 3:34|q
1 Pet 5:7>Ps 55:22|r
2 Pet 2:15-16>Num 22:5-7; 22:21-33|p
2 Pet 2:22>Prov 26:11|q|The dog is from Proverbs. The saying about the sow is not in the Old Testament.
2 Pet 3:8>Ps 90:4|r
2 Pet 3:13>Isa 65:17; 66:22|p
Jude 9>Deut 34:5-6; Zech 3:2|u|The Old Testament does not record this dispute. Deuteronomy tells of the burial of Moses, and "the Lord rebuke you" is said to Satan in Zechariah.
Jude 14-15>Gen 5:21-24|u|Genesis tells of Enoch but does not record this prophecy. It is not written in any of the 66 books.
Rev 1:7>Dan 7:13; Zech 12:10|r
Rev 1:13-15>Dan 7:9; 10:5-6|r
Rev 1:17>Isa 44:6; 48:12|r
Rev 2:27>Ps 2:8-9|r
Rev 3:7>Isa 22:22|r
Rev 4:8>Isa 6:3|r
Rev 5:5>Gen 49:9-10; Isa 11:1; 11:10|r
Rev 6:12-14>Isa 34:4; Joel 2:31|r
Rev 6:16>Hos 10:8|r
Rev 7:16-17>Isa 25:8; 49:10|r
Rev 10:7>Dan 12:7; Amos 3:7|p
Rev 11:4>Zech 4:2-3; 4:14|r
Rev 11:15>Ps 2:2; Dan 7:14|r
Rev 12:5>Ps 2:9|r
Rev 13:1-2>Dan 7:3-7|r
Rev 14:5>Isa 53:9; Zeph 3:13|r
Rev 14:8>Isa 21:9; Jer 51:7-8|r
Rev 14:14>Dan 7:13|r
Rev 14:15>Joel 3:13|r
Rev 15:3-4>Ex 15:1; Ps 86:9; Jer 10:7|r
Rev 18:2>Isa 21:9|r
Rev 18:4>Jer 51:45|r
Rev 18:7>Isa 47:7-8|r
Rev 19:3>Isa 34:10|r
Rev 19:15>Ps 2:9; Isa 11:4; 63:3|r
Rev 20:8>Ezek 38:2|r
Rev 20:12>Dan 7:10|r
Rev 21:1>Isa 65:17|r
Rev 21:3>Ezek 37:27|r
Rev 21:4>Isa 25:8; 65:19|r
Rev 21:7>2 Sam 7:14|r
Rev 21:23>Isa 60:19|r
Rev 22:1-2>Ezek 47:1; 47:12|r
Rev 22:5>Isa 60:19-20; Dan 7:18|r
Rev 22:13>Isa 44:6; 48:12|r
Rev 22:18-19>Deut 4:2; 12:32|r`;
export const quotes=Q.trim().split('\n').map((l,i)=>{const[r,k,n]=l.split('|');const[nt,ot]=r.split('>');return{i:i+1,nt,ot,k,n:n||''}});
export const KINDS={q:['Quotes','The writer quotes this passage.'],f:['Fulfills','The writer says this passage was fulfilled.'],r:['Uses the words of','The words come from this passage, though the writer does not say so.'],p:['Points back to','The writer points to the Scriptures, the prophets or an earlier event without quoting a verse. Where more than one passage fits, we list those that do.'],u:['Source not certain','No Old Testament verse has these exact words. We give the closest passages and say so.']};
