// Each step: p picture, s narration, v spoken text if different, m 1 = the line changes in place, q two versions of the question.
// Question: s sentence (parts between | can be tapped), a question, o options (the first one is right), w why, t tap answer (part number), r words to put in order, tree.
const PAT=['S + V','S + V + SC','S + V + DO','S + V + DO + OC','S + V + DO + A'],pat=k=>[PAT[k],...PAT.filter((_,i)=>i!==k)].slice(0,4);
const FUN=['subject complement','objective complement','direct object','indirect object'],fun=k=>[FUN[k],...FUN.filter((_,i)=>i!==k)];
const CL=['noun clause','adjective clause','adverb clause'],cl=k=>[CL[k],...CL.filter((_,i)=>i!==k)];
const TY=['simple','compound','complex','compound-complex'],ty=k=>[TY[k],...TY.filter((_,i)=>i!==k)];
const STORIES=[
{id:'kite',name:'The Kite',ch:'Chapters I–III',about:'the sentence, objects and complements, phrases',scale:[0,2,4,7,9,12],steps:[
{p:'k1',s:'On a hill above the town lived a boy called Sami. He had one friend, a small red kite.',q:[
 {s:'On a hill|above the town|lived|a small boy.',a:'Tap the subject.',t:3,w:'The subject can come after the verb. Who lived there? A small boy.'},
 {s:'Behind his house|stood|an old fig tree.',a:'Tap the subject.',t:2,w:'What stood there? An old fig tree. “Behind his house” only tells you where.'}]},
{p:'k2',s:'Every night he looked at the moon. The moon looked lonely, and this made Sami sad.',q:[
 {s:'The moon looked *lonely*.',a:'What is the function of *lonely*?',o:fun(0),w:'“Looked” is a linking verb here. Moon = lonely, so “lonely” describes the subject.'},
 {s:'This made Sami *sad*.',a:'What is the function of *sad*?',o:fun(1),w:'Sami = sad, and “Sami” is the direct object. So “sad” is an objective complement.'}]},
{p:'k3',s:'So he wrote the moon a letter. He tied it to the kite, and he gave the wind his letter.',q:[
 {s:'He gave *the wind* his letter.',a:'What is the function of *the wind*?',o:fun(3),w:'He gave his letter to whom? To the wind. The wind receives the direct object.'},
 {s:'He gave the wind *his letter*.',a:'What is the function of *his letter*?',o:fun(2),w:'What did he give? His letter. That is the direct object.'}]},
{p:'k4',m:1,s:'“Dear Moon,” he wrote the next night, “are you cold up there? Here are two socks.”',q:[
 {s:'The letter, together with two socks, ___ very heavy.',a:'Which verb is right?',o:['was','were','are','have been'],w:'The head of the subject is “letter”. “Together with two socks” does not make it plural.'},
 {s:'The knots in the string ___ too weak.',a:'Which verb is right?',o:['were','was','is','has been'],w:'The verb agrees with the head, “knots”, and not with “string”, which only stands nearer.'}]},
{p:'k5',s:'Then, one evening, the string broke. The kite flew over the next hill and disappeared. Sami became silent.',q:[
 {s:'The kite disappeared.',a:'What is the pattern of this sentence?',o:pat(0),w:'“Disappeared” needs nothing after it, so there are only two parts: S + V.'},
 {s:'Sami became silent.',a:'What is the pattern of this sentence?',o:pat(1),w:'“Became” is a linking verb, and Sami = silent. So “silent” is a subject complement.'}]},
{p:'k6',s:'In the morning, the kite was at his door. Somebody had repaired it. Somebody had painted the tail blue.',q:[
 {s:'Somebody painted the tail blue.',a:'What is the pattern of this sentence?',o:pat(3),w:'Somebody painted what? The tail. And the tail = blue, so “blue” is an objective complement.'},
 {s:'Somebody put the kite at his door.',a:'What is the pattern of this sentence?',o:['S + V + DO + A','S + V + DO','S + V + DO + OC','S + V + SC'],w:'“Put” needs a place. Without “at his door” the sentence is not complete, so the adverbial is required.'}]},
{p:'k7',m:1,s:'There was a note on the string. “Dear Sami, I am not the moon. I am an old man on the next hill. Thank you for the socks.”',q:[
 {s:'an old man on the next hill',a:'Which word is the head of this phrase?',o:['man','old','hill','next'],w:'What is it, a man or a hill? It is a man. “On the next hill” only tells you which man.'},
 {s:'a very long letter about two socks',a:'Which word is the head of this phrase?',o:['letter','long','socks','about'],w:'It is a letter, not a sock. The words after the head only describe it.'}]},
{p:'k8',s:'They wrote to each other all winter. The old man corrected the spelling very politely, and Sami was extremely proud.',q:[
 {s:'The old man corrected the spelling *very politely*.',a:'Give the type and the function.',o:['adverb phrase, adverbial','adjective phrase, subject complement','adverb phrase, direct object','adjective phrase, modifier'],w:'The head is the adverb “politely”, and the phrase tells you how he corrected it.'},
 {s:'Sami was *extremely proud*.',a:'Give the type and the function.',o:['adjective phrase, subject complement','adverb phrase, adverbial','noun phrase, direct object','adjective phrase, objective complement'],w:'The head is the adjective “proud”, and it describes the subject after the linking verb “was”.'}]},
{p:'k9',s:'In spring, the answers stopped. Sami climbed the next hill. The house was empty, but all his letters were on the wall.',q:[
 {s:'Sami climbed *the next hill*.',a:'Give the type and the function.',o:['noun phrase, direct object','noun phrase, subject complement','adjective phrase, adverbial','noun phrase, indirect object'],w:'The head is the noun “hill”. Climbed what? The next hill. Type says what it is, function says what it does.'},
 {a:'Which one is a clause, and not a phrase?',o:['when the answers stopped','after the long, cold winter','all the letters on the wall','extremely old and very quiet'],w:'Only this one has a subject, “the answers”, and a finite verb, “stopped”.'}]},
{p:'k10',s:'On the table lay a new kite, and one last note. “For Sami. One day, somebody will write to you. Please answer.”',q:[
 {a:'Tap the words in their natural order.',r:['a','beautiful','small','red','paper','kite'],w:'Opinion, size, colour, material, and then the noun.'},
 {a:'Tap the words in their natural order.',r:['a','lovely','old','brown','wooden','table'],w:'Opinion, age, colour, material, and then the noun.'}]},
{p:'k11',s:'Sixty years went by.'},
{p:'k12',s:'One evening, a strange kite fell into an old man’s garden. There was a letter on the string. “Dear Moon,” it began.'},
{p:'k13',m:1,s:'Sami smiled, and took his pen. “Dear friend,” he wrote. “I am not the moon.”',end:1}]},

{id:'bus',name:'The Last Bus',ch:'Chapters IV–VI',about:'verb phrases, gerunds and infinitives, coordination',scale:[0,4,7,9,12,16],steps:[
{p:'b1',s:'Nadia had an exam in Tetouan at eight in the morning. She never missed an exam, but she always missed the bus.',q:[
 {s:'The last bus|slowly|left|the station.',a:'Tap the head of the verb phrase.',t:2,w:'The head of a verb phrase is its verb. “Slowly” is the pre-head, and “the station” is the post-head.'},
 {s:'Nadia|never|missed|an exam.',a:'Tap the pre-head of the verb phrase.',t:1,w:'“Never” comes before the head, “missed”. The verb phrase is “never missed an exam”.'}]},
{p:'b2',s:'This time, she caught it. Inside sat an old man, a bride, and a farmer with a goat. Nobody spoke. The goat smiled.',q:[
 {a:'In which sentence is the verb transitive?',o:['The bride closed the window.','The doors closed.','The goat smiled.','The bus left at midnight.'],w:'Closed what? The window. A transitive use has a direct object. In “The doors closed”, nothing follows the verb.'},
 {a:'Which sentence is right?',o:['They discussed the goat.','They discussed about the goat.','They discussed on the goat.','They discussed to the goat.'],w:'“Discuss” is transitive. It takes its object directly, without a preposition.'}]},
{p:'b3',s:'The old man at the back fell asleep. The bus travelled through the mountains.',q:[
 {s:'The old man *at the back* fell asleep.',a:'What does the prepositional phrase do?',o:['It is adjectival: it modifies “man”.','It is adverbial: it modifies “fell”.','It is a direct object.','It is the subject.'],w:'Which man? The one at the back. It describes a noun, so its job is adjectival.'},
 {s:'The bus travelled *through the mountains*.',a:'What does the prepositional phrase do?',o:['It is adverbial: it modifies “travelled”.','It is adjectival: it modifies “bus”.','It is a direct object.','It is a subject complement.'],w:'Travelled where? Through the mountains. It tells you about the verb, so its job is adverbial.'}]},
{p:'b4',s:'Nadia opened her grammar book. The goat enjoyed reading. Then it enjoyed eating. It ate the whole of Chapter Five.',q:[
 {s:'The goat enjoyed *eating the book*.',a:'What is this phrase?',o:['a gerund phrase, the direct object','a participial phrase, describing “goat”','part of the main verb','an infinitive phrase, the subject'],w:'The goat enjoyed it. You can replace the phrase with “it”, so it does the job of a noun.'},
 {s:'The goat *eating the book* looked very happy.',a:'What is this phrase?',o:['a participial phrase, describing “goat”','a gerund phrase, the direct object','part of the main verb','a gerund phrase, the subject'],w:'Which goat? The one eating the book. The phrase describes a noun, so “eating” is a participle.'}]},
{p:'b5',s:'The bus was going very fast now. Nadia stood up to speak to the driver. She had one question to ask.',q:[
 {s:'She stood up *to speak to the driver*.',a:'What job does the infinitive do?',o:['the job of an adverb','the job of a noun','the job of an adjective','the job of a verb'],w:'Why did she stand up? To speak to the driver. A phrase that tells you why does the job of an adverb.'},
 {s:'She had a question *to ask*.',a:'What job does the infinitive do?',o:['the job of an adjective','the job of a noun','the job of an adverb','the job of a verb'],w:'What kind of question? A question to ask. The infinitive describes a noun.'}]},
{p:'b6',s:'There was a seat. There was a wheel, and it was turning. But there was no driver.',q:[
 {s:'It was careless ___ the driver to leave his seat.',a:'Of or for?',o:['of','for'],w:'“Careless” describes the person: the driver was careless. So we use “of”.'},
 {s:'It was difficult ___ Nadia to stay calm.',a:'Of or for?',o:['for','of'],w:'“Difficult” describes the action, and not Nadia. She was not difficult. So we use “for”.'}]},
{p:'b7',s:'The bride screamed, and the farmer closed his eyes. Then he opened them. “Has anybody seen my goat?” he asked.',q:[
 {a:'Which sentence has the right punctuation?',o:['The bride screamed, and the farmer closed his eyes.','The bride screamed and, the farmer closed his eyes.','The bride screamed, the farmer closed his eyes.','The bride, screamed and the farmer closed his eyes.'],w:'Two independent clauses are joined by “and”, so the comma goes before “and”.'},
 {a:'Which sentence has the right punctuation?',o:['The farmer closed his eyes and prayed.','The farmer closed his eyes, and prayed.','The farmer closed his eyes and, prayed.','The farmer, closed his eyes and prayed.'],w:'There is one subject with two verbs. This is a compound predicate, so it takes no comma.'}]},
{p:'b8',s:'They woke the old man. “Nobody is driving!” cried Nadia. “That is impossible,” he said. “I am the driver.”',q:[
 {s:'The bride could not drive, nor ___.',a:'Finish the sentence.',o:['could Nadia','Nadia could','could not Nadia','Nadia could not'],w:'“Nor” is already negative, and it puts the verb before the subject.'},
 {s:'He was the driver, ___ he was asleep at the back.',a:'Which conjunction fits?',o:['yet','so','for','nor'],w:'“Yet” shows a surprising contrast. A driver should not be asleep at the back.'}]},
{p:'b9',s:'Nobody moved. “If you are here,” said Nadia slowly, “then who is driving the bus?” Everybody looked to the front.',q:[
 {a:'Which one is a complete sentence?',o:['Everybody looked.','Because nobody was driving.','The goat in the driver’s cap.','Looking at the front of the bus.'],w:'It is short, but it has a subject and a finite verb, and it can stand alone. The others are fragments.'},
 {s:'Nobody was driving, the bus was turning perfectly.',a:'What is wrong with this sentence?',o:['It is a comma splice.','It is a fragment.','It is a run-on without any mark.','Nothing is wrong.'],w:'A comma alone is too weak to join two independent clauses. Write “Nobody was driving, yet the bus was turning perfectly.”'}]},
{p:'b10',s:'The goat looked back at them. It was wearing the cap. It stopped at a red light, and it waited.',q:[
 {a:'Which sentence is right?',o:['The goat was good at driving.','The goat was good at to drive.','The goat was good at drive.','The goat was good to driving.'],w:'After a preposition, such as “at”, use a gerund and never an infinitive.'},
 {s:'The light turned green the goat drove on.',a:'Which repair is right?',o:['The light turned green, and the goat drove on.','The light turned green, the goat drove on.','The light turned green and, the goat drove on.','The light. Turned green the goat drove on.'],w:'It was a run-on. A comma with “and” is strong enough to join two independent clauses.'}]},
{p:'b11',s:'They arrived at one minute to eight. Nadia passed the exam, although she knew nothing about Chapter Five.'},
{p:'b12',s:'The old man lost his job. The goat has it now. People say that it is the best driver on the line.',end:1}]},

{id:'light',name:'The Lighthouse',ch:'Chapters VII–VIII',about:'subordination, the kinds of sentences',scale:[0,1,5,7,8,12],steps:[
{p:'l1',s:'The man who kept the lighthouse was called Younes. He lived alone. Every night, he wrote down what he saw.',q:[
 {s:'The man *who kept the lighthouse* was called Younes.',a:'What kind of clause is this?',o:cl(1),w:'Which man? The one who kept the lighthouse. The clause describes a noun.'},
 {s:'Every night, he wrote down *what he saw*.',a:'What kind of clause is this?',o:cl(0),w:'He wrote it down. You can replace the clause with “it”, so it does the job of a noun.'}]},
{p:'l2',s:'One night, when he lit his lamp, another lamp answered from the sea.',q:[
 {s:'*When he lit his lamp*, another lamp answered.',a:'What kind of clause is this?',o:cl(2),w:'It answers the question “when?”, and it can move to the end of the sentence.'},
 {s:'The lamp ___ answered him was very small.',a:'Which word fits?',o:['which','who','whose','where'],w:'A lamp is a thing, and the empty place is the subject of “answered”. So we use “which” or “that”.'}]},
{p:'l3',m:1,s:'He turned his lamp off and on, three times. The other lamp did the same. Three times.',q:[
 {a:'Which sentence is right?',o:['He wondered where the light came from.','He wondered where did the light come from.','He wondered where came the light from.','He wondered from where did the light come.'],w:'Inside a noun clause, the subject comes before the verb, and there is no “did”.'},
 {a:'Which sentence is right?',o:['He asked whether anybody was there.','He asked was anybody there.','He asked that was anybody there.','He asked whether was anybody there.'],w:'For a yes/no question, use “whether” or “if”, and then the order subject, verb.'}]},
{p:'l4',s:'He opened his only map. The map, which was very old, showed nothing in that place. There was only water.',q:[
 {s:'The map, *which was very old*, showed nothing.',a:'Why are there two commas?',o:['The clause only adds information.','The clause tells us which map.','The sentence is too long.','“Which” always takes commas.'],w:'He has only one map. The clause is nonessential, so it stands between two commas.'},
 {a:'Which sentence is right?',o:['His lamp, which was his only friend, began to shake.','His lamp, that was his only friend, began to shake.','His lamp, which was his only friend began to shake.','His lamp which was his only friend, began to shake.'],w:'The clause is extra information. It needs two commas, and after a comma we never use “that”.'}]},
{p:'l5',s:'The next night, the other lamp moved first. Younes answered it, although he did not want to.',q:[
 {s:'He answered, *although* he did not want to.',a:'What does *although* show?',o:['contrast','cause','condition','purpose'],w:'He did not want to, and yet he did it. “Although” opens a clause of contrast.'},
 {a:'Which sentence is right?',o:['Although he was afraid, he answered.','Although he was afraid, but he answered.','Although, he was afraid he answered.','He was afraid, although but he answered.'],w:'One link is enough. Use “although” or “but”, and never both.'}]},
{p:'l6',m:1,s:'On the fourth night, he had a question. Before he asked it, the light answered.',q:[
 {s:'Before he asked it, the light answered.',a:'What kind of sentence is this?',o:ty(2),w:'There is one independent clause, “the light answered”, and one dependent clause. The sentence is complex.'},
 {s:'The light answered, and Younes sat down.',a:'What kind of sentence is this?',o:ty(1),w:'There are two independent clauses, joined by “and”. The sentence is compound.'}]},
{p:'l7',s:'So he took his boat. The fog was thick; however, the light was always in front of him.',q:[
 {a:'Which sentence has the right punctuation?',o:['The fog was thick; however, he could see the light.','The fog was thick, however, he could see the light.','The fog was thick, however he could see the light.','The fog was thick however; he could see the light.'],w:'“However” is an adverb and not a conjunction. It needs a semicolon or a full stop before it.'},
 {s:'The fog was thick; ___, he went on rowing.',a:'Which link fits?',o:['nevertheless','therefore','similarly','otherwise'],w:'“Nevertheless” shows contrast. The fog should stop him, but it does not.'}]},
{p:'l8',s:'After many hours, he came to another lighthouse. The door had a long scratch. It was the scratch that his own door had.',q:[
 {s:'It was the scratch *that* his own door had.',a:'Can you leave out *that*?',o:['Yes, because a subject follows it.','No, because a verb follows it.','No, because a scratch is a thing.','Yes, you can always leave it out.'],w:'After “that” comes a new subject, “his own door”. So “that” is the object, and it can go.'},
 {s:'This was the boat *that* brought him there.',a:'Can you leave out *that*?',o:['No, because it is the subject of “brought”.','Yes, because a subject follows it.','Yes, because a boat is a thing.','Yes, you can always leave it out.'],w:'A verb follows directly, so “that” is the subject of its clause. It must stay.'}]},
{p:'l9',s:'He knocked. Somebody began to come down the stairs. The steps were slow, because one knee was bad. Younes had a bad knee.',q:[
 {s:'He knocked, and somebody came down slowly, because one knee was bad.',a:'What kind of sentence is this?',o:ty(3),w:'There are two independent clauses and one dependent clause: compound-complex.'},
 {s:'The man with the lamp and the bad knee came slowly down the long, dark stairs.',a:'What kind of sentence is this?',o:ty(0),w:'Count clauses, not words. There is one finite verb, “came”, so there is one clause.'}]},
{p:'l10',s:'Through the window, he saw a book on the desk. Today’s page was already written. “Tonight a man will knock. He will think that he is me.”',q:[
 {s:'He will think *that he is me*.',a:'What is the function of the noun clause?',o:['direct object','subject','subject complement','object of a preposition'],w:'He will think what? “That he is me.” The clause stands where a direct object stands.'},
 {s:'The problem is *that he is right*.',a:'What is the function of the noun clause?',o:['subject complement','subject','direct object','object of a preposition'],w:'It follows the linking verb “is”, and the problem = that he is right.'}]},
{p:'l11',m:1,s:'The steps stopped behind the door. “Who is there?” asked a voice. It was his own voice.'},
{p:'l12',s:'He opened his mouth, but he did not know what to say. And behind him, far out at sea, another lamp was lit.',end:1}]},

{id:'tele',name:'The Telegram',ch:'Chapters IX–XI',about:'participles, parallel structure, punctuation, trees',scale:[0,3,5,7,10,12],steps:[
{p:'t1',s:'Cleaning her grandfather’s house, Lina found a telegram at the bottom of a drawer.',q:[
 {s:'*Cleaning the house*, Lina found a telegram.',a:'Which full clause does the participle come from?',o:['While she was cleaning the house','While the telegram was cleaning the house','Although the house was clean','Which was cleaning the house'],w:'The hidden subject of the participle is the subject of the main clause, Lina.'},
 {s:'the papers which were kept in the drawer',a:'Make the clause shorter.',o:['the papers kept in the drawer','the papers keeping in the drawer','the papers which kept in the drawer','the papers were kept in the drawer'],w:'Delete “which” and “were”. The past participle stays, because the meaning is passive.'}]},
{p:'t2',s:'It was forty years old. It had no commas and no full stops, because in those days every mark cost money.',q:[
 {a:'In which sentence does the participle not dangle?',o:['Reading the telegram, Lina felt cold.','Reading the telegram, her hands began to shake.','Reading the telegram, the room became silent.','Reading the telegram, tears came to her eyes.'],w:'Who was reading? Lina was. Hands, rooms and tears cannot read.'},
 {s:'Folded in four, ___.',a:'Finish the sentence. The participle must not dangle.',o:['the telegram was very small','Lina opened the telegram','her hand held the telegram','her grandfather kept the telegram'],w:'What was folded in four? The telegram. So the telegram must be the subject of the main clause.'}]},
{p:'t3',s:'“It is from Zohra,” said her grandfather. “She left me. I read it once, I closed the drawer, and I never opened it again.”',q:[
 {s:'He read it, folded it and ___.',a:'Finish the sentence with a parallel form.',o:['hid it','hiding it','to hide it','he was hiding it'],w:'Read, folded, hid. Items that do the same job take the same form.'},
 {s:'He neither answered ___.',a:'Finish the sentence with a parallel form.',o:['nor asked','nor he asked','nor asking','or to ask'],w:'“Neither” stands before a verb, so “nor” must stand before the same form of a verb.'}]},
{p:'t4',m:1,s:'But Lina was a student of Grammar Three, and something was wrong. “I am leaving you alone,” she read. “Will understand.” Who will understand?',q:[
 {s:'“Will understand.”',a:'Why is this not a sentence?',o:['It has no subject.','It has no verb.','It has no comma.','It is too short.'],w:'Every finite verb needs a subject. Somebody has to understand.'},
 {s:'The telegram had lost ___ punctuation.',a:'Which word is right?',o:['its','it’s','its’','it is'],w:'Try “it is punctuation”. It makes no sense, so the word is “its”, without an apostrophe.'}]},
{p:'t5',m:1,s:'She took a pencil. There was one place, and only one, where the first full stop could go.',q:[
 {s:'I am leaving you alone will understand',a:'Where does the full stop go?',o:['I am leaving. You alone will understand.','I am leaving you. Alone will understand.','I am leaving you alone. Will understand.','I am. Leaving you alone will understand.'],w:'Now both verbs have a subject: “I am leaving” and “You alone will understand”.'},
 {s:'I am leaving|you alone|will understand',a:'Tap the subject of “will understand”.',t:1,w:'“You alone” is the subject. So it cannot belong to “I am leaving”.'}]},
{p:'t6',m:1,s:'One small dot. She was not leaving him. She was leaving the town, and only he would understand. “Wait for me at the old harbour.”',q:[
 {a:'Zohra is speaking to Idriss. Which sentence is right?',o:['Wait for me, Idriss.','Wait for me Idriss.','Wait, for me Idriss.','Wait for, me Idriss.'],w:'A name in direct address is separated from the rest of the sentence by a comma.'},
 {s:'She asked him for only one thing ___ time.',a:'Which mark fits?',o:['a colon','a semicolon','an apostrophe','a question mark'],w:'The words before the mark are a complete sentence, and the mark announces what follows. That is a colon.'}]},
{p:'t7',s:'The old man said nothing for a long time. Forty years is a long time to misread a sentence. “Get your coat,” said Lina.',q:[
 {a:'Which one has the right punctuation?',o:['“Get your coat,” said Lina.','“Get your coat.” said Lina.','“Get your coat” said Lina.','“Get your coat,” Said Lina.'],w:'A comma closes the spoken words, and “said” has a small letter, because the sentence goes on.'},
 {a:'Which one is right?',o:['She asked why he had never gone.','She asked why he had never gone?','She asked why had he never gone.','She asked, “why he had never gone”.'],w:'This is an indirect question. It has the order subject, verb, and it ends with a full stop.'}]},
{p:'t8',s:'They walked to the old harbour. Lina saw a woman with a telescope.',q:[
 {s:'Lina saw a woman *with a telescope*.',a:'The woman has the telescope. Where does the PP hang in the tree?',o:['inside the NP, after “woman”','under VP, beside the NP','directly under S','inside the subject NP'],w:'It tells you which woman, so it belongs to the noun and hangs inside its NP.'},
 {s:'Lina saw a woman *with a telescope*.',a:'Suppose Lina has the telescope. Where does the PP hang in the tree?',o:['under VP, beside the NP','inside the NP, after “woman”','directly under S','inside the subject NP'],w:'It tells you how Lina saw her, so it belongs to the verb and hangs from VP.'}]},
{p:'t9',s:'The woman watched the boats. She watched every boat, one after another, as if she had time.',q:[
 {tree:'[S [NP [Det The] [N woman]] [? [V watched] [NP [Det the] [N boats]]]]',a:'Which label is missing?',o:['VP','NP','PP','AP'],w:'S divides into NP and VP. The head of this group is the verb “watched”.'},
 {tree:'[S [NP [Det The] [N woman]] [VP [V watched] [? [Det the] [N boats]]]]',a:'Which label is missing?',o:['NP','VP','AP','CP'],w:'The head is the noun “boats”, so it is an NP. Under VP, after a transitive verb, it is the direct object.'}]},
{p:'t10',m:1,s:'The old man stopped. The woman who waited there had grey hair. But he knew that it was Zohra.',q:[
 {tree:'[S [NP [Det The] [N woman] [? [Rel who] [S [NP Ø] [VP [V waited]]]]] [VP [V smiled]]]',a:'Which label is missing?',o:['CP','PP','VP','AdvP'],w:'A connecting word with its clause forms a CP. It hangs inside the NP, so it is an adjective clause.'},
 {tree:'[S [NP [Pron He]] [VP [V knew] [CP [C that] [S [NP [Pron she]] [VP [V waited]]]]]]',a:'What does the CP do here?',o:['It is a noun clause, the direct object.','It is an adjective clause, inside NP.','It is an adverb clause of time.','It is the subject.'],w:'It hangs under VP, after “knew”, where an object could stand. He knew it.'}]},
{p:'t11',s:'She had not waited for forty years. She had stopped after one. But she still liked the harbour.'},
{p:'t12',m:1,s:'“You are late,” she said. He sat down beside her. “There was no full stop,” he said.',end:1}]}
];
const LAST={s:'A kite, a bus, a lamp and a telegram. It was the same line all the time, and you have followed it from one end to the other. Now the pencil is in your hand.'};
if(typeof module!=='undefined')module.exports={STORIES,LAST};
