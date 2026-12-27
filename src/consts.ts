/** Start of every command and reply */
export const SOM = '0'
/** End of every line, in both directions */
export const EOM = '\r\n'
/** Sent before closing, to end the telnet session */
export const END_SESSION = 'exit'

/** Lines the unit sends while logging in, which are not commands */
export const LoginPrompt = {
	Password: 'Enter Password',
	Success: 'Login Successful',
	Failure: 'Password is different',
} as const

/** Command codes, sent after {@link SOM}. Parameters follow the code */
export const cmd = {
	infoReq: '0F',
	stop: '10',
	play: '12',
	record: '13',
	pause: '14', //ready
	jog: '15',
	shuttle: '16',
	flashLoad: '17',
	eject: '18',
	skip: '1A',
	call: '1D',
	autoCueLevelPreset: '20',
	autoTrackLevelPreset: '21',
	directTrackSearchPreset: '23',
	pitchControlDataPreset: '25',
	autoTrackTimePreset: '26',
	clockDataPreset: '27',
	syncRecLevelPreset: '28',
	textPreset: '29',
	timeSearchPreset: '2C',
	keyControlDataPreset: '2D',
	autoCueSelect: '30',
	autoTrackSelect: '31',
	eomTrackTimePreset: '32',
	eomMediaTimePreset: '33',
	pitchControlSelect: '35',
	autoReadySelect: '36',
	repeatModeSelect: '37',
	syncRecSelect: '38',
	incrPlaySelect: '3A',
	keyControlSelect: '3D',
	remoteLocalModeSelect: '4C',
	playModeSelect: '4D',
	playModeSense: '4E',
	mechaStatusSense: '50',
	specifiedDeviceStatusSense: '51',
	trackNumSense: '55',
	mediaStatusSense: '56',
	currentTrackInfoSense: '57',
	currentTrackTimeSense: '58',
	nameSense: '59',
	totalTrackNoTotalTimeSense: '5D',
	pgmTotalTrackNoTotalTimeSense: '5E',
	keyboardTypeSense: '5F',
	powerControl: '75',
	errorSense: '78',
	cautionSense: '79',
	vendorCommand: '7F',
	deviceSelect: '7F01',
	divide: '7F02',
	delete: '7F03',
	timeSkipPreset: '7F0701',
	timeSkipSense: '7F0702',
	playAreaSelect: '7F074F',
	autoTrackSizePreset: '7F0823',
	userWordPreset: '7F082A',
	userWordSense: '7F085A',
	fileNameSelect: '7F0860',
	currentMediaRecordableTimeSense: '7F1010',
	mediaFormat: '7F1044',
	inputSelect: '7F1210',
	fileRename: '7F4200',
	currentFolderSelect: '7F4A23',
	createFolder: '7F4A40',
	renameFolder: '7F4A42',
	currentFolderNoSense: '7F4A55',
	searchFolderNo: '7F4A56',
	folderNameSense: '7F4A59',
	folderCountSense: '7F4A5D',
	fileCountSense: '7F4A5E',
} as const

/** The parameter that asks a select command for the current setting rather than changing it */
export const SENSE = 'FF'

/** INPUT SELECT reserves data 5/6 for '00', with Sense in data 7/8. */
export const INPUT_SENSE = cmd.inputSelect + '00' + SENSE

/** Reply codes: the two characters after {@link SOM} */
export const resp = {
	keepAlive: 'FA',
	infoReturn: '8F',
	flashLoadAck: '97',
	autoCueLevelReturn: 'A0',
	autoTrackLevelReturn: 'A1',
	pitchControlDataReturn: 'A5',
	autoTrackTimeReturn: 'A6',
	clockDateReturn: 'A7',
	syncRecLevelReturn: 'A8',
	keyControlDataReturn: 'AD',
	autoCueSelectReturn: 'B0',
	autoTrackSelectReturn: 'B1',
	eomTrackTimeReturn: 'B2',
	eomMediaTimeReturn: 'B3',
	pitchControlSelectReturn: 'B5',
	autoReadySelectReturn: 'B6',
	repeatSelectReturn: 'B7',
	syncRecSelectReturn: 'B8',
	incrPlaySelectReturn: 'BA',
	remoteLocalModeReturn: 'CC',
	playModeReturn: 'CE',
	mechaStatusReturn: 'D0',
	specifiedDeviceStatusReturn: 'D1',
	trackNoStatusReturn: 'D5',
	mediaStatusReturn: 'D6',
	trackCurrentInfoReturn: 'D7',
	trackCurrentTimeReturn: 'D8',
	nameReturn: 'D9',
	totalTrackNoTotalTimeReturn: 'DD',
	pgmTotalTrackNoTotalTimeReturn: 'DE',
	keyboardTypeReturn: 'DF',
	errorSenseRequest: 'F0',
	cautionSenseRequest: 'F1',
	illegalStatus: 'F2',
	powerOnStatus: 'F4',
	powerControlReturn: 'F5',
	changeStatus: 'F6',
	errorSenseReturn: 'F8',
	cautionSenseReturn: 'F9',
	vendorCommandReturn: 'FF',
} as const

/** Vendor command replies: {@link resp.vendorCommandReturn} and the four characters after it */
export const vendorResp = {
	deviceSelectReturn: 'FF01',
	timeSkipReturn: 'FF0702',
	playAreaSelectReturn: 'FF07CF',
	autoTrackSizeReturn: 'FF08A3',
	userWordPresetReturn: 'FF082A',
	userWordSenseReturn: 'FF08DA',
	fileNameSelectReturn: 'FF08E0',
	currentMediaRecordableTimeReturn: 'FF1090',
	mediaFormatAck: 'FF10C4',
	inputSelectReturn: 'FF1290',
	fileRenameAck: 'FF4280',
	createFolderAck: 'FF4AC0',
	renameFolderAck: 'FF4AC2',
	currentFolderNoReturn: 'FF4AD5',
	searchFolderNoReturn: 'FF4AD6',
	folderNameReturn: 'FF4AD9',
	fileNameReturn: 'FF4ADA',
	folderCountReturn: 'FF4ADD',
	fileCountReturn: 'FF4ADE',
} as const

/** Queried once logged in, so feedbacks and variables have something to show */
export const cmdOnLogin: readonly string[] = [
	cmd.errorSense,
	cmd.cautionSense,
	cmd.mechaStatusSense,
	cmd.trackNumSense,
	cmd.deviceSelect + SENSE,
	cmd.repeatModeSelect + SENSE,
	cmd.syncRecSelect + SENSE,
	cmd.incrPlaySelect + SENSE,
	cmd.remoteLocalModeSelect + SENSE,
	cmd.playModeSense,
	INPUT_SENSE,
	cmd.playAreaSelect + SENSE,
]

/** Polled every keepalive interval, with the current track time sense. They keep the session open as well */
export const cmdOnKeepAlive: readonly string[] = [cmd.mechaStatusSense, cmd.trackNumSense]
