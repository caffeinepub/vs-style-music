import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Array "mo:core/Array";
import List "mo:core/List";
import Iter "mo:core/Iter";

actor {
  type Category = {
    #marathi;
    #devotional;
    #edit;
  };

  type Song = {
    title : Text;
    youtubeId : Text;
    category : Category;
  };

  type ChannelInfo = {
    name : Text;
    description : Text;
    youtubeUrl : Text;
  };

  module Song {
    public func fromTextCategory(categoryText : Text) : Category {
      switch (categoryText) {
        case ("marathi") { #marathi };
        case ("devotional") { #devotional };
        case ("edit") { #edit };
        case (_) { Runtime.trap("Invalid category") };
      };
    };
  };

  let songs = List.empty<Song>();

  let channelInfo = {
    name = "VS Style";
    description = "Music channel with a variety of styles.";
    youtubeUrl = "https://www.youtube.com/@VStyleVlogsAndEdits";
  };

  public shared ({ caller }) func addSong(title : Text, youtubeId : Text, category : Text) : async () {
    let newSong : Song = {
      title;
      youtubeId;
      category = Song.fromTextCategory(category);
    };
    songs.add(newSong);
  };

  public query ({ caller }) func getChannelInfo() : async ChannelInfo {
    channelInfo;
  };

  public query ({ caller }) func getSongsByCategory(category : Text) : async [Song] {
    let requestedCategory = Song.fromTextCategory(category);
    songs.values().toArray().filter(func(song) { song.category == requestedCategory });
  };

  public query ({ caller }) func getAllSongs() : async [Song] {
    songs.toArray();
  };
};
