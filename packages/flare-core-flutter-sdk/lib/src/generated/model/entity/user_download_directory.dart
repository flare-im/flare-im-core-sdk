// GENERATED. Do not edit by hand.

/// Response fields for UserDownloadDirectory.
final class UserDownloadDirectory {
  /// wire: `managedByBrowser`. 
  final bool? managedByBrowser;
  /// wire: `supportsPicker`. 
  final bool? supportsPicker;
  /// wire: `directory`. 
  final String directory;
  /// wire: `defaultDirectory`. 
  final String defaultDirectory;
  /// wire: `customDirectory`. 
  final String? customDirectory;
  /// wire: `isCustom`. 
  final bool isCustom;
  /// wire: `subfolder`. 
  final String subfolder;

  const UserDownloadDirectory({
    this.managedByBrowser,
    this.supportsPicker,
    this.directory = '',
    this.defaultDirectory = '',
    this.customDirectory,
    this.isCustom = false,
    this.subfolder = '',
  });
}
